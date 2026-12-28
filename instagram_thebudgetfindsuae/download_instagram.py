#!/usr/bin/env python3
"""Download all available photos, carousel slides, videos, and Reels from an Instagram profile.

Organizes downloaded media into:
  - <output>/Images/   (original-quality photos and image slides)
  - <output>/Videos/   (original-quality videos and Instagram Reels)
  - <output>/Metadata/ (index state, captions CSV, and local session files)

Produces:
  - <output>/failed_items.txt
  - <output>/download_summary.json

Supports:
  1. Interactive login:   --login YOUR_IG_USERNAME
  2. Saved session reuse: --session-user YOUR_IG_USERNAME
  3. Netscape cookies:    --cookies path/to/cookies.txt
  4. Anonymous (limited): --anonymous
"""

from __future__ import annotations

import argparse
import csv
import getpass
import hashlib
import http.cookiejar
import json
import random
import re
import sys
import time
import unicodedata
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

import instaloader
import requests
from instaloader.exceptions import (
    BadCredentialsException,
    ConnectionException,
    InstaloaderException,
    InvalidArgumentException,
    LoginRequiredException,
    PrivateProfileNotFollowedException,
    ProfileNotExistsException,
    QueryReturnedBadRequestException,
    TooManyRequestsException,
    TwoFactorAuthRequiredException,
)

DEFAULT_PROFILE = "thebudgetfindsuae"
BASE_DIR = Path(__file__).resolve().parent
USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/131.0.0.0 Safari/537.36"
)
CONTENT_TYPE_EXT = {
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/heic": ".heic",
    "image/gif": ".gif",
    "video/mp4": ".mp4",
    "video/quicktime": ".mov",
    "video/webm": ".webm",
}


def slugify_caption(text: str | None, fallback: str, max_len: int = 45) -> str:
    if not text:
        return fallback
    # Strip hashtags/excess whitespace while keeping meaningful words
    first_line = text.strip().splitlines()[0]
    cleaned = re.sub(r"https?://\S+", "", first_line)
    cleaned = re.sub(r"[@#]([A-Za-z0-9_.]+)", r"\1", cleaned)
    normalized = unicodedata.normalize("NFKD", cleaned).encode("ascii", "ignore").decode("ascii")
    slug = re.sub(r"[^A-Za-z0-9]+", "-", normalized).strip("-").lower()
    if not slug:
        return fallback
    if len(slug) > max_len:
        slug = slug[:max_len].rstrip("-")
    return slug or fallback


def guess_extension(url: str, content_type: str | None, is_video: bool) -> str:
    if content_type:
        ct = content_type.split(";")[0].strip().lower()
        if ct in CONTENT_TYPE_EXT:
            return CONTENT_TYPE_EXT[ct]
    path_ext = Path(urlparse(url).path).suffix.lower()
    if path_ext in {".jpg", ".jpeg", ".png", ".webp", ".heic", ".gif", ".mp4", ".mov", ".webm"}:
        return ".jpg" if path_ext == ".jpeg" else path_ext
    return ".mp4" if is_video else ".jpg"


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def load_index(index_path: Path) -> dict[str, Any]:
    if index_path.exists():
        try:
            data = json.loads(index_path.read_text(encoding="utf-8"))
            data.setdefault("items", {})
            data.setdefault("hashes", {})
            return data
        except Exception as exc:
            print(f"[WARN] Could not parse existing index ({exc}); starting fresh.")
    return {"items": {}, "hashes": {}}


def save_index(index_path: Path, index: dict[str, Any]) -> None:
    tmp = index_path.with_suffix(".tmp")
    tmp.write_text(json.dumps(index, indent=2, ensure_ascii=False), encoding="utf-8")
    tmp.replace(index_path)


def scan_existing_hashes(directories: list[Path], index: dict[str, Any]) -> None:
    known_hashes: dict[str, str] = index["hashes"]
    added = 0
    for d in directories:
        if not d.exists():
            continue
        for f in d.iterdir():
            if not f.is_file() or f.name.endswith(".part"):
                continue
            rel = str(f.relative_to(d.parent))
            if rel in known_hashes.values():
                continue
            try:
                digest = sha256_file(f)
            except OSError:
                continue
            if digest not in known_hashes:
                known_hashes[digest] = rel
                added += 1
    if added:
        print(f"[INFO] Indexed {added} existing local file(s) for duplicate detection.")


def unique_target_path(folder: Path, stem: str, ext: str) -> Path:
    candidate = folder / f"{stem}{ext}"
    counter = 2
    while candidate.exists():
        candidate = folder / f"{stem}_dup{counter}{ext}"
        counter += 1
    return candidate


def download_media_file(
    session: requests.Session,
    url: str,
    folder: Path,
    stem: str,
    is_video: bool,
    known_hashes: dict[str, str],
    max_retries: int = 3,
) -> tuple[str, Path | None, str | None]:
    """Download media directly without re-encoding.

    Returns (status, saved_path_or_none, sha256_or_none)
    status is one of: "downloaded", "duplicate_hash"
    """
    last_err: Exception | None = None
    for attempt in range(1, max_retries + 1):
        tmp_path: Path | None = None
        try:
            with session.get(url, stream=True, timeout=(20, 120)) as resp:
                if resp.status_code in {429, 500, 502, 503, 504}:
                    wait = min(30, 3 * (2 ** (attempt - 1))) + random.uniform(0.5, 2.0)
                    print(f"    [RETRY] HTTP {resp.status_code}, waiting {wait:.1f}s (attempt {attempt}/{max_retries})")
                    time.sleep(wait)
                    last_err = RuntimeError(f"HTTP {resp.status_code}")
                    continue
                resp.raise_for_status()
                ext = guess_extension(url, resp.headers.get("Content-Type"), is_video)
                tmp_path = folder / f"{stem}.part"
                hasher = hashlib.sha256()
                size = 0
                with tmp_path.open("wb") as out:
                    for chunk in resp.iter_content(chunk_size=1024 * 256):
                        if not chunk:
                            continue
                        out.write(chunk)
                        hasher.update(chunk)
                        size += len(chunk)
                if size == 0:
                    raise RuntimeError("Downloaded 0 bytes")
                digest = hasher.hexdigest()
                if digest in known_hashes:
                    tmp_path.unlink(missing_ok=True)
                    return "duplicate_hash", None, digest
                final_path = unique_target_path(folder, stem, ext)
                tmp_path.replace(final_path)
                known_hashes[digest] = str(final_path.relative_to(folder.parent))
                return "downloaded", final_path, digest
        except Exception as exc:
            if tmp_path is not None:
                tmp_path.unlink(missing_ok=True)
            last_err = exc
            if attempt < max_retries:
                wait = min(20, 2 * attempt) + random.uniform(0.5, 1.5)
                print(f"    [RETRY] {exc}; retrying in {wait:.1f}s ({attempt}/{max_retries})")
                time.sleep(wait)
    raise RuntimeError(f"Failed after {max_retries} attempts: {last_err}")


def load_cookies_into_loader(loader: instaloader.Instaloader, cookies_path: Path) -> str:
    if not cookies_path.exists():
        raise FileNotFoundError(f"Cookies file not found: {cookies_path}")
    jar = http.cookiejar.MozillaCookieJar(str(cookies_path))
    jar.load(ignore_discard=True, ignore_expires=True)
    # Copy cookies into Instaloader's requests session
    loaded_names: set[str] = set()
    for cookie in jar:
        if "instagram.com" in (cookie.domain or ""):
            loader.context._session.cookies.set(
                cookie.name,
                cookie.value,
                domain=cookie.domain,
                path=cookie.path or "/",
            )
            loaded_names.add(cookie.name)
    if "sessionid" not in loaded_names:
        raise RuntimeError(
            "The cookies.txt file does not contain an Instagram 'sessionid' cookie. "
            "Make sure you are logged into instagram.com when exporting cookies."
        )
    # Mirror csrftoken header if present
    csrf = loader.context._session.cookies.get("csrftoken")
    if csrf:
        loader.context._session.headers.update({"X-CSRFToken": csrf})
    username = loader.test_login()
    if not username:
        raise RuntimeError(
            "Instagram rejected the cookies (session expired or invalid). "
            "Try exporting fresh cookies or using --login."
        )
    loader.context.username = username
    print(f"[OK] Authenticated via cookies as @{username}")
    return username


def login_interactive(loader: instaloader.Instaloader, username: str, meta_dir: Path) -> None:
    session_file = meta_dir / f"session-{username}"
    if session_file.exists():
        try:
            loader.load_session_from_file(username, str(session_file))
            verified = loader.test_login()
            if verified:
                print(f"[OK] Loaded saved session for @{verified}")
                return
            print("[WARN] Saved session expired; prompting for fresh login.")
        except Exception as exc:
            print(f"[WARN] Could not reuse saved session ({exc}); prompting for fresh login.")

    password = getpass.getpass(f"Instagram password for @{username} (hidden): ")
    try:
        loader.login(username, password)
    except TwoFactorAuthRequiredException:
        code = input("Enter your 2FA verification code: ").strip()
        loader.two_factor_login(code)
    except BadCredentialsException as exc:
        raise RuntimeError(f"Invalid credentials: {exc}") from exc
    loader.save_session_to_file(str(session_file))
    print(f"[OK] Logged in as @{username}. Session saved locally to {session_file.name} (gitignored).")


def load_saved_session(loader: instaloader.Instaloader, username: str, meta_dir: Path) -> None:
    session_file = meta_dir / f"session-{username}"
    if not session_file.exists():
        raise FileNotFoundError(
            f"Saved session file not found: {session_file}. Run once with --login {username} first."
        )
    loader.load_session_from_file(username, str(session_file))
    verified = loader.test_login()
    if not verified:
        raise RuntimeError(
            f"Saved session for @{username} is expired or invalid. Re-run with --login {username}."
        )
    print(f"[OK] Reused saved session for @{verified}")


def is_reel_post(post: instaloader.Post, source: str) -> bool:
    if source == "reel":
        return True
    try:
        node = getattr(post, "_node", {}) or {}
        if node.get("product_type") == "clips":
            return True
    except Exception:
        pass
    return False


def post_permalink(shortcode: str, is_reel: bool) -> str:
    return f"https://www.instagram.com/reel/{shortcode}/" if is_reel else f"https://www.instagram.com/p/{shortcode}/"


def collect_media_nodes(post: instaloader.Post) -> list[tuple[int, bool, str]]:
    """Return list of (slide_index, is_video, url) for a post."""
    nodes: list[tuple[int, bool, str]] = []
    if post.typename == "GraphSidecar":
        for idx, side in enumerate(post.get_sidecar_nodes(), start=1):
            url = side.video_url if side.is_video else side.display_url
            if not url:
                raise RuntimeError(f"Missing media URL on slide {idx}")
            nodes.append((idx, bool(side.is_video), url))
    else:
        url = post.video_url if post.is_video else post.url
        if not url:
            raise RuntimeError("Missing media URL on post")
        nodes.append((1, bool(post.is_video), url))
    return nodes


def write_csv_row(csv_path: Path, row: dict[str, str], write_header: bool) -> None:
    fieldnames = ["date_utc", "shortcode", "type", "source", "url", "status", "files", "caption", "error"]
    with csv_path.open("a", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        if write_header:
            writer.writeheader()
        writer.writerow(row)


def main() -> int:
    parser = argparse.ArgumentParser(description="Download all photos, videos, and Reels from an Instagram profile.")
    parser.add_argument("--profile", default=DEFAULT_PROFILE, help=f"Instagram username (default: {DEFAULT_PROFILE})")
    parser.add_argument("--output", default=str(BASE_DIR), help="Output root folder containing Images/ and Videos/")
    auth_group = parser.add_mutually_exclusive_group()
    auth_group.add_argument("--login", metavar="USERNAME", help="Login interactively (supports 2FA) and save session locally")
    auth_group.add_argument("--session-user", metavar="USERNAME", help="Reuse an existing saved local session file")
    auth_group.add_argument("--cookies", metavar="PATH", help="Path to Netscape-format cookies.txt exported from browser")
    auth_group.add_argument("--anonymous", action="store_true", help="Attempt unauthenticated download (usually blocked by Instagram)")
    parser.add_argument("--delay", type=float, default=1.5, help="Base delay in seconds between posts (default: 1.5)")
    parser.add_argument("--max-posts", type=int, default=0, help="Optional limit per section for testing (0 = all)")
    parser.add_argument("--skip-reels", action="store_true", help="Skip the separate Reels tab scan")
    parser.add_argument("--only-reels", action="store_true", help="Only scan the Reels tab")
    parser.add_argument("--no-profile-pic", action="store_true", help="Skip downloading the profile picture")
    args = parser.parse_args()

    out_dir = Path(args.output).resolve()
    images_dir = out_dir / "Images"
    videos_dir = out_dir / "Videos"
    meta_dir = out_dir / "Metadata"
    for d in (images_dir, videos_dir, meta_dir):
        d.mkdir(parents=True, exist_ok=True)

    index_path = meta_dir / "downloaded_index.json"
    csv_path = meta_dir / "posts_index.csv"
    failed_path = out_dir / "failed_items.txt"
    summary_path = out_dir / "download_summary.json"

    index = load_index(index_path)
    scan_existing_hashes([images_dir, videos_dir], index)

    loader = instaloader.Instaloader(
        user_agent=USER_AGENT,
        download_pictures=False,
        download_videos=False,
        download_video_thumbnails=False,
        download_geotags=False,
        download_comments=False,
        save_metadata=False,
        compress_json=False,
        quiet=True,
        max_connection_attempts=3,
        request_timeout=45.0,
        fatal_status_codes=[401],
    )

    try:
        if args.cookies:
            load_cookies_into_loader(loader, Path(args.cookies).expanduser().resolve())
        elif args.login:
            login_interactive(loader, args.login.lstrip("@"), meta_dir)
        elif args.session_user:
            load_saved_session(loader, args.session_user.lstrip("@"), meta_dir)
        elif args.anonymous:
            print("[WARN] Running anonymously — Instagram frequently blocks or rate-limits unauthenticated access.")
        else:
            print(
                "Please choose an authentication method:\n"
                "  --login YOUR_USERNAME        (recommended: interactive prompt + 2FA, saves local session)\n"
                "  --cookies path\\to\\cookies.txt (Netscape cookies exported from browser)\n"
                "  --session-user YOUR_USERNAME (reuse previously saved session)\n"
                "  --anonymous                  (best-effort, usually blocked by Instagram)"
            )
            return 2
    except Exception as exc:
        print(f"[ERROR] Authentication failed: {exc}")
        return 1

    target = args.profile.lstrip("@").strip()
    print(f"\n[INFO] Fetching profile @{target} ...")
    try:
        profile = instaloader.Profile.from_username(loader.context, target)
    except ProfileNotExistsException:
        print(f"[ERROR] Profile @{target} does not exist or could not be found.")
        return 1
    except (LoginRequiredException, TooManyRequestsException, ConnectionException, InstaloaderException) as exc:
        print(f"[ERROR] Could not load profile @{target}: {exc}")
        return 1

    print(
        f"[OK] Found @{profile.username} | Name: {profile.full_name} | "
        f"Posts reported: {profile.mediacount} | Private: {profile.is_private} | "
        f"Followed by viewer: {profile.followed_by_viewer}"
    )

    if profile.is_private and not profile.followed_by_viewer:
        print("[ERROR] This profile is private and your logged-in account does not follow it.")
        return 1

    # Save profile metadata snapshot
    (meta_dir / "profile_info.json").write_text(
        json.dumps(
            {
                "username": profile.username,
                "full_name": profile.full_name,
                "biography": profile.biography,
                "mediacount": profile.mediacount,
                "followers": profile.followers,
                "followees": profile.followees,
                "is_private": profile.is_private,
                "fetched_at_utc": datetime.now(timezone.utc).isoformat(),
            },
            indent=2,
            ensure_ascii=False,
        ),
        encoding="utf-8",
    )

    # Create a dedicated download session inheriting cookies + headers
    dl_session = requests.Session()
    dl_session.headers.update({"User-Agent": USER_AGENT, "Referer": "https://www.instagram.com/"})
    dl_session.cookies.update(loader.context._session.cookies)

    stats = {
        "profile": profile.username,
        "started_at_utc": datetime.now(timezone.utc).isoformat(),
        "reported_mediacount": profile.mediacount,
        "posts_seen": 0,
        "reels_seen": 0,
        "images_downloaded": 0,
        "videos_downloaded": 0,
        "reels_downloaded": 0,
        "skipped_already_downloaded": 0,
        "skipped_duplicate_hash": 0,
        "failed_count": 0,
        "output_dir": str(out_dir),
    }
    failures: list[dict[str, str]] = []
    seen_shortcodes_this_run: set[str] = set()
    csv_needs_header = not csv_path.exists()

    # Profile picture
    if not args.no_profile_pic and profile.profile_pic_url:
        pic_key = f"__profile_pic__:{profile.username}"
        if pic_key not in index["items"]:
            try:
                status, saved, digest = download_media_file(
                    dl_session,
                    profile.profile_pic_url,
                    images_dir,
                    f"profile_pic_{profile.username}",
                    is_video=False,
                    known_hashes=index["hashes"],
                )
                index["items"][pic_key] = {"status": status, "file": saved.name if saved else None, "sha256": digest}
                save_index(index_path, index)
                if status == "downloaded" and saved:
                    stats["images_downloaded"] += 1
                    print(f"[OK] Profile picture saved -> Images/{saved.name}")
                else:
                    stats["skipped_duplicate_hash"] += 1
            except Exception as exc:
                err_msg = f"Profile picture download failed: {exc}"
                print(f"[FAIL] {err_msg}")
                failures.append({"shortcode": "profile_pic", "url": profile.profile_pic_url, "error": err_msg})
                stats["failed_count"] += 1

    def process_post(post: instaloader.Post, source: str) -> None:
        nonlocal csv_needs_header
        shortcode = post.shortcode
        if shortcode in seen_shortcodes_this_run:
            return
        seen_shortcodes_this_run.add(shortcode)

        is_reel = is_reel_post(post, source)
        url = post_permalink(shortcode, is_reel)
        date_str = post.date_utc.strftime("%Y-%m-%d")
        caption = post.caption or ""
        kind = "reel" if is_reel else ("carousel" if post.typename == "GraphSidecar" else ("video" if post.is_video else "image"))

        if source == "reel":
            stats["reels_seen"] += 1
        else:
            stats["posts_seen"] += 1

        try:
            nodes = collect_media_nodes(post)
        except Exception as exc:
            err = f"Could not inspect media nodes: {exc}"
            print(f"  [FAIL] {shortcode} ({kind}) -> {err}")
            failures.append({"shortcode": shortcode, "url": url, "error": err})
            stats["failed_count"] += 1
            write_csv_row(
                csv_path,
                {
                    "date_utc": post.date_utc.isoformat(),
                    "shortcode": shortcode,
                    "type": kind,
                    "source": source,
                    "url": url,
                    "status": "failed",
                    "files": "",
                    "caption": caption.replace("\r", " ").replace("\n", " ")[:300],
                    "error": err,
                },
                csv_needs_header,
            )
            csv_needs_header = False
            return

        slug = slugify_caption(caption, fallback="reel" if is_reel else "post")
        saved_files: list[str] = []
        item_errors: list[str] = []
        total_slides = len(nodes)
        all_skipped = True

        for slide_idx, is_video, media_url in nodes:
            item_key = f"{shortcode}:{slide_idx}"
            if item_key in index["items"] and index["items"][item_key].get("status") in {"downloaded", "duplicate_hash"}:
                stats["skipped_already_downloaded"] += 1
                prev_file = index["items"][item_key].get("file")
                if prev_file:
                    saved_files.append(prev_file)
                continue

            all_skipped = False
            tag = "_reel" if (is_reel and is_video) else ""
            suffix = f"_{slide_idx:02d}" if total_slides > 1 else ""
            stem = f"{date_str}_{shortcode}{tag}_{slug}{suffix}"
            target_dir = videos_dir if is_video else images_dir

            try:
                status, saved_path, digest = download_media_file(
                    dl_session,
                    media_url,
                    target_dir,
                    stem,
                    is_video=is_video,
                    known_hashes=index["hashes"],
                )
                rel = str(saved_path.relative_to(out_dir)) if saved_path else None
                index["items"][item_key] = {
                    "shortcode": shortcode,
                    "slide": slide_idx,
                    "type": "video" if is_video else "image",
                    "is_reel": is_reel,
                    "status": status,
                    "file": rel,
                    "sha256": digest,
                    "url": url,
                }
                if status == "downloaded" and rel:
                    saved_files.append(rel)
                    if is_video:
                        stats["videos_downloaded"] += 1
                        if is_reel:
                            stats["reels_downloaded"] += 1
                    else:
                        stats["images_downloaded"] += 1
                    print(f"  [OK] {rel}")
                else:
                    stats["skipped_duplicate_hash"] += 1
                    print(f"  [SKIP-DUP] {shortcode} slide {slide_idx} (identical content already saved)")
            except Exception as exc:
                err_msg = f"slide {slide_idx} ({'video' if is_video else 'image'}): {exc}"
                item_errors.append(err_msg)
                failures.append({"shortcode": f"{shortcode}#{slide_idx}", "url": url, "error": err_msg})
                stats["failed_count"] += 1
                print(f"  [FAIL] {shortcode} {err_msg}")

            save_index(index_path, index)

        overall_status = "partial_fail" if (item_errors and saved_files) else ("failed" if item_errors else ("skipped_existing" if all_skipped else "ok"))
        write_csv_row(
            csv_path,
            {
                "date_utc": post.date_utc.isoformat(),
                "shortcode": shortcode,
                "type": kind,
                "source": source,
                "url": url,
                "status": overall_status,
                "files": "; ".join(saved_files),
                "caption": caption.replace("\r", " ").replace("\n", " ")[:300],
                "error": " | ".join(item_errors),
            },
            csv_needs_header,
        )
        csv_needs_header = False

        if not all_skipped and args.delay > 0:
            time.sleep(args.delay + random.uniform(0.0, 0.8))

    # 1. Scan all main profile posts (photos, carousels, videos, grid Reels)
    if not args.only_reels:
        print("\n[INFO] Scanning all profile posts...")
        count = 0
        try:
            for post in profile.get_posts():
                count += 1
                print(f"[POST {count}] {post.date_utc:%Y-%m-%d} {post.shortcode} ({post.typename})")
                process_post(post, source="post")
                if args.max_posts and count >= args.max_posts:
                    print(f"[INFO] Reached --max-posts={args.max_posts} for posts section.")
                    break
        except PrivateProfileNotFollowedException as exc:
            err = f"Posts scan blocked (private profile): {exc}"
            print(f"[FAIL] {err}")
            failures.append({"shortcode": "posts_tab", "url": f"https://www.instagram.com/{profile.username}/", "error": err})
            stats["failed_count"] += 1
        except (LoginRequiredException, TooManyRequestsException, QueryReturnedBadRequestException, ConnectionException, InstaloaderException) as exc:
            err = f"Posts scan interrupted after {count} post(s): {exc}"
            print(f"[FAIL] {err}")
            failures.append({"shortcode": "posts_tab", "url": f"https://www.instagram.com/{profile.username}/", "error": err})
            stats["failed_count"] += 1
        except KeyboardInterrupt:
            print("\n[WARN] Interrupted by user. Progress so far is saved.")

    # 2. Scan Reels tab separately to catch Reels not displayed on the main grid
    if not args.skip_reels:
        print("\n[INFO] Scanning Reels tab...")
        rcount = 0
        try:
            if not hasattr(profile, "get_reels"):
                raise RuntimeError("Installed instaloader version does not expose profile.get_reels()")
            for reel in profile.get_reels():
                rcount += 1
                if reel.shortcode in seen_shortcodes_this_run:
                    continue
                print(f"[REEL {rcount}] {reel.date_utc:%Y-%m-%d} {reel.shortcode}")
                process_post(reel, source="reel")
                if args.max_posts and rcount >= args.max_posts:
                    print(f"[INFO] Reached --max-posts={args.max_posts} for reels section.")
                    break
        except (LoginRequiredException, TooManyRequestsException, QueryReturnedBadRequestException, ConnectionException, InstaloaderException, RuntimeError) as exc:
            err = f"Reels tab scan error after {rcount} reel(s): {exc}"
            print(f"[WARN] {err}")
            failures.append({"shortcode": "reels_tab", "url": f"https://www.instagram.com/{profile.username}/reels/", "error": err})
            stats["failed_count"] += 1
        except KeyboardInterrupt:
            print("\n[WARN] Interrupted by user during Reels scan. Progress so far is saved.")

    stats["finished_at_utc"] = datetime.now(timezone.utc).isoformat()
    save_index(index_path, index)
    summary_path.write_text(json.dumps(stats, indent=2, ensure_ascii=False), encoding="utf-8")

    # Write human-readable failure report
    if failures:
        lines = [
            f"Unsuccessful items for @{profile.username} ({stats['finished_at_utc']})",
            f"Total failures: {len(failures)}",
            "-" * 72,
        ]
        for item in failures:
            lines.append(f"{item['shortcode']} | {item['url']} | {item['error']}")
        failed_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    else:
        failed_path.write_text(
            f"All accessible items for @{profile.username} downloaded without errors ({stats['finished_at_utc']}).\n",
            encoding="utf-8",
        )

    print("\n" + "=" * 60)
    print(f"Finished downloading @{profile.username}")
    print(f"  Output folder:        {out_dir}")
    print(f"  Images saved:         {stats['images_downloaded']}  (Images/)")
    print(f"  Videos/Reels saved:   {stats['videos_downloaded']}  (Videos/, {stats['reels_downloaded']} flagged as Reels)")
    print(f"  Already downloaded:   {stats['skipped_already_downloaded']}")
    print(f"  Duplicate hashes:     {stats['skipped_duplicate_hash']}")
    print(f"  Failed items:         {stats['failed_count']}  (see failed_items.txt)")
    print("=" * 60)
    return 0 if not failures else 0


if __name__ == "__main__":
    sys.exit(main())
