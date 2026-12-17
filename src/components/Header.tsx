"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useStore } from "@/context/StoreContext";
import { BUSINESS_INFO, NAV_LINKS } from "@/lib/business";
import { useBodyScrollLock } from "@/lib/scrollLock";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const mobileOpen = mobileOpenPath === pathname;

  const {
    cartCount,
    wishlistIds,
    openBag,
    openWishlist,
    openSearch,
  } = useStore();

  useBodyScrollLock(mobileOpen);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpenPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const openMobile = () => setMobileOpenPath(pathname);
  const closeMobile = () => setMobileOpenPath(null);

  const darkOverHero = isHome && !scrolled;

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* A. Announcement Bar */}
      <div className="bg-[#101010] text-[#F7F5F0] border-b border-[#282828] pt-[env(safe-area-inset-top)]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-1.5 sm:py-2 flex items-center justify-between gap-2 text-[9px] min-[375px]:text-[10px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.18em] uppercase">
          <span className="flex items-center gap-2 text-[#F7F5F0]/90 truncate">
            <span
              className="inline-block h-1.5 w-1.5 shrink-0 bg-[#C6A66B]"
              aria-hidden="true"
            />
            <span className="truncate">
              Dubai Watch Retail · Al Hudaiba Mall, Al Mina Street
            </span>
          </span>
          <div className="hidden md:flex items-center gap-4 lg:gap-5 text-[#A3A3A3] shrink-0">
            <span className="hidden xl:inline">
              Curated Showcase Catalogue — Stock &amp; Delivery Confirmed Directly
            </span>
            <span className="hidden xl:inline text-[#282828]" aria-hidden="true">
              |
            </span>
            <a
              href={BUSINESS_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C6A66B] hover:text-[#F7F5F0] transition-colors whitespace-nowrap"
            >
              WhatsApp {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* B. Sticky Luxury Navigation */}
      <header
        className={`transition-all duration-500 border-b ${
          darkOverHero
            ? "bg-[#101010]/88 backdrop-blur-md text-[#F7F5F0] border-white/10"
            : "bg-[#F7F5F0]/95 backdrop-blur-md text-[#101010] border-[#E4DFD5] shadow-[0_6px_28px_-20px_rgba(16,16,16,0.35)]"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4">
          {/* Left group on mobile: menu trigger + logo */}
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={openMobile}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                className="h-11 w-10 min-[375px]:w-11 -ml-2 flex items-center justify-center hover:text-[#C6A66B] transition-colors cursor-pointer"
              >
                <Menu className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Brand Logo */}
            <BrandLogo
              tone={darkOverHero ? "light" : "dark"}
              hideEmblemOnTiny
            />
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href.split("?")[0].split("#")[0]) &&
                    !item.href.includes("?") &&
                    !item.href.includes("#");

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative text-[11px] uppercase tracking-[0.18em] xl:tracking-[0.2em] font-medium py-1.5 whitespace-nowrap transition-colors ${
                    active
                      ? "text-[#C6A66B]"
                      : darkOverHero
                      ? "text-[#F7F5F0]/90 hover:text-[#C6A66B]"
                      : "text-[#101010]/85 hover:text-[#C6A66B]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[1px] bg-[#C6A66B]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Utility Icons: Search, Wishlist, Shopping Bag */}
          <div className="flex items-center gap-0 min-[375px]:gap-0.5 sm:gap-2 -mr-1.5 sm:mr-0 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search watches"
              className="h-11 w-10 min-[375px]:w-11 flex items-center justify-center hover:text-[#C6A66B] transition-colors cursor-pointer"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={openWishlist}
              aria-label={`Open wishlist (${wishlistIds.length} saved)`}
              className="relative h-11 w-10 min-[375px]:w-11 flex items-center justify-center hover:text-[#C6A66B] transition-colors cursor-pointer"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.6} />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1.5 right-1 h-4 min-w-[16px] px-1 bg-[#C6A66B] text-[#101010] text-[9px] font-semibold flex items-center justify-center">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={openBag}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="relative h-11 w-10 min-[375px]:w-11 flex items-center justify-center hover:text-[#C6A66B] transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1 h-4 min-w-[16px] px-1 bg-[#C6A66B] text-[#101010] text-[9px] font-semibold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-0 z-50 bg-[#101010]/70 backdrop-blur-sm lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          onClick={closeMobile}
        >
          <div
            className="w-[88vw] max-w-sm h-dvh bg-[#101010] text-[#F7F5F0] flex flex-col justify-between px-5 sm:px-6 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] overflow-y-auto tbf-scroll animate-drawer-in-left shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#282828]">
                <BrandLogo tone="light" compact />
                <button
                  type="button"
                  onClick={closeMobile}
                  aria-label="Close mobile menu"
                  className="h-11 w-11 flex items-center justify-center border border-[#282828] text-[#F7F5F0] hover:border-[#C6A66B] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Quick Search Trigger */}
              <button
                type="button"
                onClick={() => {
                  closeMobile();
                  openSearch();
                }}
                className="mt-5 w-full min-h-[44px] px-3.5 bg-[#1C1C1C] border border-[#282828] text-[#CFCAC0] text-xs tracking-wide flex items-center gap-2.5 hover:border-[#C6A66B] transition-colors cursor-pointer"
              >
                <Search className="h-4 w-4 text-[#C6A66B] shrink-0" />
                <span>Search watches by style, dial, or SKU...</span>
              </button>

              <nav aria-label="Mobile Navigation" className="mt-5 flex flex-col">
                {NAV_LINKS.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={closeMobile}
                      className={`min-h-[48px] py-3 border-b border-[#1C1C1C] font-serif text-xl tracking-wide transition-colors flex items-center justify-between ${
                        active
                          ? "text-[#C6A66B]"
                          : "text-[#F7F5F0] hover:text-[#C6A66B]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs text-[#C6A66B]" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  );
                })}
                <Link
                  href="/wishlist"
                  onClick={closeMobile}
                  className={`min-h-[48px] py-3 border-b border-[#1C1C1C] font-serif text-xl tracking-wide transition-colors flex items-center justify-between ${
                    pathname === "/wishlist"
                      ? "text-[#C6A66B]"
                      : "text-[#F7F5F0] hover:text-[#C6A66B]"
                  }`}
                >
                  <span>Saved Wishlist ({wishlistIds.length})</span>
                  <span className="text-xs text-[#C6A66B]" aria-hidden="true">
                    →
                  </span>
                </Link>
                <Link
                  href="/cart"
                  onClick={closeMobile}
                  className={`min-h-[48px] py-3 border-b border-[#1C1C1C] font-serif text-xl tracking-wide transition-colors flex items-center justify-between ${
                    pathname === "/cart"
                      ? "text-[#C6A66B]"
                      : "text-[#F7F5F0] hover:text-[#C6A66B]"
                  }`}
                >
                  <span>Shopping Bag ({cartCount})</span>
                  <span className="text-xs text-[#C6A66B]" aria-hidden="true">
                    →
                  </span>
                </Link>
              </nav>
            </div>

            <div className="pt-6 mt-6 space-y-4 border-t border-[#282828]">
              <div className="flex items-start gap-2.5 text-xs text-[#A3A3A3]">
                <MapPin className="h-4 w-4 text-[#C6A66B] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.fullAddress}</span>
              </div>
              <a
                href={BUSINESS_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobile}
                className="w-full min-h-[46px] bg-[#C6A66B] text-[#101010] text-[11px] uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 hover:bg-[#d5b77e] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
