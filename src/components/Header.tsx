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

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMobile = () => setMobileOpenPath(pathname);
  const closeMobile = () => setMobileOpenPath(null);

  const darkOverHero = isHome && !scrolled;

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* A. Announcement Bar */}
      <div className="bg-[#101010] text-[#F7F5F0] border-b border-[#282828] px-4 py-2">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] tracking-[0.18em] uppercase">
          <span className="flex items-center gap-2 text-[#F7F5F0]/90">
            <span className="inline-block h-1.5 w-1.5 bg-[#C6A66B]" aria-hidden="true" />
            Dubai Watch Retail · Al Hudaiba Mall, Al Mina Street
          </span>
          <div className="hidden md:flex items-center gap-5 text-[#929292]">
            <span>Curated Showcase Catalogue — Stock &amp; Delivery Confirmed Directly</span>
            <span className="text-[#282828]">|</span>
            <a
              href={BUSINESS_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C6A66B] hover:text-[#F7F5F0] transition-colors"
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
            ? "bg-[#101010]/85 backdrop-blur-md text-[#F7F5F0] border-white/10"
            : "bg-[#F7F5F0]/95 backdrop-blur-md text-[#101010] border-[#E4DFD5] shadow-[0_6px_28px_-20px_rgba(16,16,16,0.35)]"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-4">
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={openMobile}
              aria-label="Open navigation menu"
              className="p-2 -ml-2 hover:text-[#C6A66B] transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>

          {/* Brand Logo */}
          <BrandLogo tone={darkOverHero ? "light" : "dark"} />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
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
                  className={`relative text-[11px] uppercase tracking-[0.2em] font-medium py-1 transition-colors ${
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
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search watches"
              className="h-10 w-10 flex items-center justify-center hover:text-[#C6A66B] transition-colors cursor-pointer"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={openWishlist}
              aria-label={`Open wishlist (${wishlistIds.length} saved)`}
              className="relative h-10 w-10 flex items-center justify-center hover:text-[#C6A66B] transition-colors cursor-pointer"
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
              className="relative h-10 w-10 flex items-center justify-center hover:text-[#C6A66B] transition-colors cursor-pointer"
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
          className="fixed inset-0 z-50 bg-[#101010]/70 backdrop-blur-sm lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          onClick={closeMobile}
        >
          <div
            className="w-full max-w-sm h-full bg-[#101010] text-[#F7F5F0] flex flex-col justify-between p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#282828]">
                <BrandLogo tone="light" compact />
                <button
                  type="button"
                  onClick={closeMobile}
                  aria-label="Close mobile menu"
                  className="h-10 w-10 flex items-center justify-center border border-[#282828] text-[#F7F5F0] hover:border-[#C6A66B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMobile}
                    className="py-3.5 border-b border-[#1C1C1C] font-serif text-xl tracking-wide text-[#F7F5F0] hover:text-[#C6A66B] transition-colors flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-[#C6A66B]">→</span>
                  </Link>
                ))}
                <Link
                  href="/wishlist"
                  onClick={closeMobile}
                  className="py-3.5 border-b border-[#1C1C1C] font-serif text-xl tracking-wide text-[#F7F5F0] hover:text-[#C6A66B] transition-colors flex items-center justify-between"
                >
                  <span>Saved Wishlist ({wishlistIds.length})</span>
                  <span className="text-xs text-[#C6A66B]">→</span>
                </Link>
                <Link
                  href="/cart"
                  onClick={closeMobile}
                  className="py-3.5 border-b border-[#1C1C1C] font-serif text-xl tracking-wide text-[#F7F5F0] hover:text-[#C6A66B] transition-colors flex items-center justify-between"
                >
                  <span>Shopping Bag ({cartCount})</span>
                  <span className="text-xs text-[#C6A66B]">→</span>
                </Link>
              </nav>
            </div>

            <div className="pt-8 space-y-4 border-t border-[#282828]">
              <div className="flex items-start gap-2.5 text-xs text-[#929292]">
                <MapPin className="h-4 w-4 text-[#C6A66B] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.fullAddress}</span>
              </div>
              <a
                href={BUSINESS_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 bg-[#C6A66B] text-[#101010] text-[11px] uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2"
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

