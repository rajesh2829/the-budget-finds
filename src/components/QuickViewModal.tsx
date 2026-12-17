"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { WatchProduct } from "@/data/catalogue";
import { buildWhatsAppUrl, formatAed } from "@/lib/business";
import { useBodyScrollLock } from "@/lib/scrollLock";

function QuickViewContent({
  product,
  onClose,
}: {
  product: WatchProduct;
  onClose: () => void;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const wishlisted = isWishlisted(product.id);
  const activeImage = product.images[activeImgIdx] ?? product.images[0];

  const whatsappUrl = buildWhatsAppUrl(
    `Hello The Budget Finds Dubai, I would like to confirm availability and pricing for the showcase piece: ${product.name} (${product.sku}) listed at ${formatAed(
      product.priceAed
    )}.`
  );

  return (
    <div
      className="relative w-full max-w-4xl bg-[#F7F5F0] border border-[#C6A66B]/40 shadow-2xl overflow-hidden max-h-[90dvh] overflow-y-auto tbf-scroll"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close quick view"
        className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 h-11 w-11 bg-white/95 border border-[#E4DFD5] text-[#101010] flex items-center justify-center hover:border-[#101010] transition-colors cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Gallery */}
        <div className="bg-white p-4 sm:p-6 flex flex-col gap-3">
          <div className="relative aspect-[4/3] md:aspect-[3/4] w-full bg-[#F7F5F0] overflow-hidden">
            <Image
              src={activeImage}
              alt={product.name}
              fill
              sizes="(max-width: 767px) 100vw, 450px"
              className="object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto tbf-no-scrollbar">
              {product.images.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setActiveImgIdx(idx)}
                  aria-label={`Preview angle ${idx + 1}`}
                  className={`relative w-16 h-20 shrink-0 overflow-hidden border transition-colors cursor-pointer ${
                    idx === activeImgIdx
                      ? "border-[#101010]"
                      : "border-[#E4DFD5] opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} angle ${idx + 1}`}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-5 sm:p-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#666666]">
              <span>{product.brandLine}</span>
              <span>·</span>
              <span className="text-[#856834] font-medium">
                Demo Showcase Item
              </span>
            </div>

            <h2 className="mt-2 font-serif text-2xl sm:text-3xl text-[#101010] leading-tight">
              {product.name}
            </h2>

            <p className="mt-3 text-xl font-semibold text-[#101010]">
              {formatAed(product.priceAed)}
            </p>
            <p className="text-[11px] text-[#5C5C5C] mt-0.5">
              {product.availabilityLabel}
            </p>

            <p className="mt-4 text-sm text-[#4A4A4A] leading-relaxed">
              {product.description}
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 border-y border-[#E4DFD5] py-4 text-xs">
              <div>
                <dt className="text-[#666666] uppercase tracking-[0.14em] text-[10px]">
                  Case Size
                </dt>
                <dd className="text-[#101010] font-medium mt-0.5">
                  {product.specs.caseDiameter}
                </dd>
              </div>
              <div>
                <dt className="text-[#666666] uppercase tracking-[0.14em] text-[10px]">
                  Movement
                </dt>
                <dd className="text-[#101010] font-medium mt-0.5">
                  {product.specs.movement}
                </dd>
              </div>
              <div>
                <dt className="text-[#666666] uppercase tracking-[0.14em] text-[10px]">
                  Material
                </dt>
                <dd className="text-[#101010] font-medium mt-0.5">
                  {product.specs.caseMaterial}
                </dd>
              </div>
              <div>
                <dt className="text-[#666666] uppercase tracking-[0.14em] text-[10px]">
                  Strap
                </dt>
                <dd className="text-[#101010] font-medium mt-0.5">
                  {product.specs.strapOrBracelet}
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-3">
            <div className="flex items-stretch gap-2">
              <div className="flex items-center border border-[#101010]/25 bg-white shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 sm:w-11 h-11 flex items-center justify-center text-[#101010] hover:bg-[#F7F5F0] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-2.5 text-xs font-medium min-w-[1.75rem] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 sm:w-11 h-11 flex items-center justify-center text-[#101010] hover:bg-[#F7F5F0] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(product.id, quantity, true);
                  onClose();
                }}
                className="flex-1 min-w-0 h-11 px-3 bg-[#101010] text-[#F7F5F0] text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-2 hover:bg-[#1C1C1C] transition-colors cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4 text-[#C6A66B] shrink-0" />
                <span className="truncate">Add to Bag</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`h-11 w-11 shrink-0 border flex items-center justify-center transition-colors cursor-pointer ${
                  wishlisted
                    ? "bg-[#101010] border-[#101010] text-[#C6A66B]"
                    : "bg-white border-[#101010]/25 text-[#101010] hover:border-[#101010]"
                }`}
              >
                <Heart
                  className="h-4 w-4"
                  fill={wishlisted ? "#C6A66B" : "none"}
                />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] border border-[#101010] text-[#101010] text-[10px] uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-2 hover:bg-[#101010] hover:text-[#F7F5F0] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#C6A66B]" />
                WhatsApp Enquiry
              </a>
              <Link
                href={`/products/${product.slug}`}
                onClick={onClose}
                className="min-h-[44px] border border-[#E4DFD5] bg-white text-[#101010] text-[10px] uppercase tracking-[0.18em] font-medium flex items-center justify-center hover:border-[#101010] transition-colors"
              >
                Full Specifications
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView } = useStore();

  useBodyScrollLock(Boolean(quickViewProduct));

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#101010]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view of ${quickViewProduct.name}`}
      onClick={closeQuickView}
    >
      <QuickViewContent
        key={quickViewProduct.id}
        product={quickViewProduct}
        onClose={closeQuickView}
      />
    </div>
  );
}
