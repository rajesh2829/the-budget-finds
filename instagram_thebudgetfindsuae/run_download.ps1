param(
    [string]$Profile = "thebudgetfindsuae",
    [string]$Login = "",
    [string]$SessionUser = "",
    [string]$Cookies = "",
    [switch]$Anonymous,
    [double]$Delay = 1.5,
    [int]$MaxPosts = 0,
    [switch]$SkipReels,
    [switch]$OnlyReels
)

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$PythonExe = Join-Path $ScriptDir ".venv\Scripts\python.exe"
$Downloader = Join-Path $ScriptDir "download_instagram.py"

if (-not (Test-Path $PythonExe)) {
    Write-Error "Virtual environment not found at $PythonExe"
    exit 1
}

$ArgsList = @($Downloader, "--profile", $Profile, "--output", $ScriptDir, "--delay", "$Delay")

if ($Cookies) {
    $ArgsList += @("--cookies", $Cookies)
} elseif ($Login) {
    $ArgsList += @("--login", $Login)
} elseif ($SessionUser) {
    $ArgsList += @("--session-user", $SessionUser)
} elseif ($Anonymous) {
    $ArgsList += "--anonymous"
} else {
    Write-Host "Instagram Download Helper (@$Profile)" -ForegroundColor Cyan
    Write-Host "Choose how to authenticate (password is entered locally and never shared):"
    Write-Host "  1) Login with your Instagram username & password (supports 2FA, saves local session)"
    Write-Host "  2) Reuse an existing saved session"
    Write-Host "  3) Use a Netscape cookies.txt file exported from your browser"
    $Choice = Read-Host "Enter 1, 2, or 3"
    switch ($Choice) {
        "1" {
            $User = Read-Host "Enter your Instagram username (without @)"
            $ArgsList += @("--login", $User.Trim())
        }
        "2" {
            $User = Read-Host "Enter the Instagram username of the saved session"
            $ArgsList += @("--session-user", $User.Trim())
        }
        "3" {
            $CookiePath = Read-Host "Enter full path to cookies.txt"
            $ArgsList += @("--cookies", $CookiePath.Trim('"').Trim())
        }
        default {
            Write-Error "Invalid choice."
            exit 1
        }
    }
}

if ($MaxPosts -gt 0) { $ArgsList += @("--max-posts", "$MaxPosts") }
if ($SkipReels) { $ArgsList += "--skip-reels" }
if ($OnlyReels) { $ArgsList += "--only-reels" }

& $PythonExe @ArgsList
exit $LASTEXITCODE
