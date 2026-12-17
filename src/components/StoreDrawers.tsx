"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { WATCH_CATALOGUE } from "@/data/catalogue";
import { formatAed } from "@/lib/business";
import { WhatsAppConciergeCheckout } from "@/lib/checkout";
import { useBodyScrollLock } from "@/lib/scrollLock";

export function StoreDrawers() {
  const {
    cartItems,
    cartCount,
    subtotalAed,
    wishlistProducts,
    isBagOpen,
    closeBag,
    isWishlistOpen,
    closeWishlist,
    isSearchOpen,
    closeSearch,
    updateQuantity,
    removeFromCart,
    addToCart,
    toggleWishlist,
    toastMessage,
  } = useStore();

  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useBodyScrollLock(isBagOpen || isWishlistOpen || isSearchOpen);

  useEffect(() => {
    if (!isSearchOpen) return;
    const id = window.requestAnimationFrame(() => {
      searchInputRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(id);
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeBag();
        closeWishlist();
        closeSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeBag, closeWishlist, closeSearch]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return WATCH_CATALOGUE.slice(0, 4);
    return WATCH_CATALOGUE.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.style.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.specs.dialFinish.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
    );
  }, [query]);

  const bagWhatsAppHref = WhatsAppConciergeCheckout.buildOrderEnquiryUrl(
    cartItems,
    subtotalAed
  );

  return (
    <>
      {/* Shopping Bag Drawer */}
      {isBagOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#101010]/65 backdrop-blur-sm flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
          onClick={closeBag}
        >
          <div
            className="w-full max-w-md h-dvh bg-[#F7F5F0] text-[#101010] flex flex-col justify-between shadow-2xl animate-drawer-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 sm:px-6 pt-[max(1rem,env(safe-area-inset-top))] pb-4 sm:py-5 bg-white border-b border-[#E4DFD5] flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl tracking-wide">
                  Shopping Bag
                </h2>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#666666] mt-0.5">
                  {cartCount} {cartCount === 1 ? "Timepiece" : "Timepieces"}
                </p>
              </div>
              <button
                type="button"
                onClick={closeBag}
                aria-label="Close shopping bag"
                className="h-11 w-11 border border-[#E4DFD5] flex items-center justify-center hover:border-[#101010] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3.5 sm:space-y-4 tbf-scroll">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag
                    className="h-10 w-10 text-[#C6A66B] mb-4"
                    strokeWidth={1.2}
                  />
                  <h3 className="font-serif text-xl text-[#101010]">
                    Your Bag Is Empty
                  </h3>
                  <p className="mt-2 text-xs text-[#5C5C5C] max-w-xs leading-relaxed">
                    Explore our curated showcase pieces or speak directly with
                    our Dubai showroom concierge.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeBag}
                    className="mt-6 min-h-[44px] px-6 py-3 bg-[#101010] text-[#F7F5F0] text-[10px] uppercase tracking-[0.22em] inline-flex items-center hover:bg-[#1C1C1C]"
                  >
                    Explore Watches
                  </Link>
                </div>
              ) : (
                cartItems.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex gap-3.5 sm:gap-4 bg-white p-3.5 border border-[#E4DFD5]"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={closeBag}
                      className="relative w-20 h-24 bg-[#F7F5F0] shrink-0 overflow-hidden"
                    >
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div className="flex justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={closeBag}
                            className="font-serif text-base leading-snug hover:text-[#856834] line-clamp-2"
                          >
                            {product.name}
                          </Link>
                          <p className="text-[10px] uppercase tracking-[0.16em] text-[#666666] mt-0.5 truncate">
                            {product.sku} · Demo
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#666666] hover:text-[#101010] h-10 w-10 -mr-2 -mt-1.5 flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-3">
                        <div className="flex items-center border border-[#E4DFD5]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="h-9 w-9 flex items-center justify-center hover:bg-[#F7F5F0] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2.5 text-xs font-medium">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="h-9 w-9 flex items-center justify-center hover:bg-[#F7F5F0] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold whitespace-nowrap">
                          {formatAed(product.priceAed * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-5 sm:p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] bg-white border-t border-[#E4DFD5] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#5C5C5C]">
                    Estimated Showcase Total
                  </span>
                  <span className="font-serif text-2xl font-medium">
                    {formatAed(subtotalAed)}
                  </span>
                </div>
                <p className="text-[11px] text-[#5C5C5C] leading-relaxed">
                  Online card checkout is disabled until store inventory and
                  payment gateway details are confirmed. Reserve directly via
                  WhatsApp or view full bag.
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  <a
                    href={bagWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] bg-[#101010] text-[#F7F5F0] text-[11px] uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 hover:bg-[#1C1C1C] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C6A66B]" />
                    Confirm via WhatsApp
                  </a>
                  <Link
                    href="/cart"
                    onClick={closeBag}
                    className="min-h-[44px] border border-[#101010] text-[#101010] text-[10px] uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 hover:bg-[#F7F5F0] transition-colors"
                  >
                    View Full Bag &amp; Reservation
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Wishlist Drawer */}
      {isWishlistOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#101010]/65 backdrop-blur-sm flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Saved Wishlist"
          onClick={closeWishlist}
        >
          <div
            className="w-full max-w-md h-dvh bg-[#F7F5F0] text-[#101010] flex flex-col justify-between shadow-2xl animate-drawer-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 sm:px-6 pt-[max(1rem,env(safe-area-inset-top))] pb-4 sm:py-5 bg-white border-b border-[#E4DFD5] flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl tracking-wide">
                  Saved Wishlist
                </h2>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#666666] mt-0.5">
                  {wishlistProducts.length}{" "}
                  {wishlistProducts.length === 1 ? "Piece Saved" : "Pieces Saved"}
                </p>
              </div>
              <button
                type="button"
                onClick={closeWishlist}
                aria-label="Close wishlist"
                className="h-11 w-11 border border-[#E4DFD5] flex items-center justify-center hover:border-[#101010] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3.5 sm:space-y-4 tbf-scroll">
              {wishlistProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <Heart
                    className="h-10 w-10 text-[#C6A66B] mb-4"
                    strokeWidth={1.2}
                  />
                  <h3 className="font-serif text-xl">No Saved Watches Yet</h3>
                  <p className="mt-2 text-xs text-[#5C5C5C] max-w-xs leading-relaxed">
                    Tap the heart icon on any watch to keep a personal shortlist
                    for your visit to Al Hudaiba Mall.
                  </p>
                </div>
              ) : (
                wishlistProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-3.5 sm:gap-4 bg-white p-3.5 border border-[#E4DFD5]"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={closeWishlist}
                      className="relative w-20 h-24 bg-[#F7F5F0] shrink-0 overflow-hidden"
                    >
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div className="flex justify-between gap-2">
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={closeWishlist}
                          className="font-serif text-base leading-snug hover:text-[#856834] line-clamp-2"
                        >
                          {product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          aria-label={`Remove ${product.name} from wishlist`}
                          className="text-[#666666] hover:text-[#101010] h-10 w-10 -mr-2 -mt-1.5 flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-3">
                        <span className="text-sm font-semibold whitespace-nowrap">
                          {formatAed(product.priceAed)}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(product.id, 1, true)}
                          className="min-h-[40px] px-3.5 bg-[#101010] text-[#F7F5F0] text-[10px] uppercase tracking-[0.16em] hover:bg-[#1C1C1C] cursor-pointer whitespace-nowrap"
                        >
                          Move to Bag
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-5 sm:p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] bg-white border-t border-[#E4DFD5]">
              <Link
                href="/wishlist"
                onClick={closeWishlist}
                className="w-full min-h-[46px] border border-[#101010] text-[#101010] text-[10px] uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 hover:bg-[#101010] hover:text-[#F7F5F0] transition-colors"
              >
                Open Full Wishlist Page
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#101010]/80 backdrop-blur-md flex items-start justify-center pt-[max(1rem,env(safe-area-inset-top))] sm:pt-20 pb-4 px-3 sm:px-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Search Catalogue"
          onClick={closeSearch}
        >
          <div
            className="w-full max-w-3xl bg-[#F7F5F0] border border-[#C6A66B]/40 shadow-2xl p-4 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#101010] pb-2.5 gap-2.5">
              <Search className="h-5 w-5 text-[#C6A66B] shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search watches by style, dial, case size, or SKU..."
                aria-label="Search watches by style, dial, case size, or SKU"
                className="w-full min-h-[40px] bg-transparent text-base sm:text-lg text-[#101010] placeholder:text-[#666666] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search text"
                  className="h-10 px-2 text-[10px] uppercase tracking-[0.16em] text-[#666666] hover:text-[#101010] cursor-pointer shrink-0"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="h-11 w-11 flex items-center justify-center hover:text-[#C6A66B] cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 sm:mt-6">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                  {query.trim()
                    ? `Matching Showcase Results (${searchResults.length})`
                    : "Suggested Showcase Pieces"}
                </span>
                <Link
                  href={`/shop${
                    query.trim()
                      ? `?q=${encodeURIComponent(query.trim())}`
                      : ""
                  }`}
                  onClick={closeSearch}
                  className="min-h-[36px] inline-flex items-center text-[10px] uppercase tracking-[0.2em] text-[#101010] border-b border-[#C6A66B] shrink-0"
                >
                  View All in Shop
                </Link>
              </div>

              {searchResults.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#5C5C5C]">
                  No showcase pieces matched &ldquo;{query}&rdquo;. Try searching
                  for Dress, Diver, GMT, or Ivory.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[55dvh] overflow-y-auto tbf-scroll">
                  {searchResults.map((item) => (
                    <Link
                      key={item.id}
                      href={`/products/${item.slug}`}
                      onClick={closeSearch}
                      className="flex items-center gap-3.5 bg-white p-3 border border-[#E4DFD5] hover:border-[#C6A66B] transition-colors min-h-[76px]"
                    >
                      <div className="relative w-14 h-18 bg-[#F7F5F0] shrink-0 overflow-hidden">
                        <Image
                          src={item.images[0]}
                          alt={item.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-[#666666] truncate">
                          {item.style} · {item.specs.caseDiameter}
                        </p>
                        <p className="font-serif text-base text-[#101010] truncate">
                          {item.name}
                        </p>
                        <p className="text-xs font-semibold text-[#101010] mt-0.5">
                          {formatAed(item.priceAed)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Subtle Bottom Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] inset-x-4 sm:inset-x-auto sm:right-6 sm:max-w-sm z-50 bg-[#101010] text-[#F7F5F0] border border-[#C6A66B]/60 px-4 sm:px-5 py-3 text-xs tracking-wide shadow-xl"
        >
          <span className="inline-block h-1.5 w-1.5 bg-[#C6A66B] mr-2.5 align-middle" />
          {toastMessage}
        </div>
      )}
    </>
  );
}
