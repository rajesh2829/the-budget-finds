"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Heart,
  Info,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { WatchProduct } from "@/data/catalogue";
import { BUSINESS_INFO, buildWhatsAppUrl, formatAed } from "@/lib/business";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

interface ProductDetailClientProps {
  product: WatchProduct;
  relatedProducts: WatchProduct[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const primaryCtaRef = useRef<HTMLDivElement | null>(null);

  const wishlisted = isWishlisted(product.id);
  const activeImage = product.images[selectedImageIdx] ?? product.images[0];

  useEffect(() => {
    const el = primaryCtaRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show mobile sticky action bar once the primary CTA scrolls above viewport
        setShowStickyCta(
          !entry.isIntersecting && entry.boundingClientRect.top < 0
        );
      },
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    `Hello The Budget Finds Dubai, I would like to confirm stock and pricing for: ${product.name} (${product.sku}) shown at ${formatAed(
      product.priceAed
    )}.`
  );

  const specRows = [
    { label: "Reference SKU", value: product.sku },
    { label: "Case Diameter", value: product.specs.caseDiameter },
    { label: "Case Material", value: product.specs.caseMaterial },
    { label: "Movement", value: product.specs.movement },
    { label: "Crystal", value: product.specs.crystal },
    { label: "Water Resistance", value: product.specs.waterResistance },
    { label: "Strap / Bracelet", value: product.specs.strapOrBracelet },
    { label: "Dial Finish", value: product.specs.dialFinish },
  ];

  return (
    <div className="bg-[#F7F5F0]">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#E4DFD5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 min-h-[44px] py-2 flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#666666] overflow-x-auto tbf-no-scrollbar whitespace-nowrap">
          <Link href="/" className="py-1 hover:text-[#101010] shrink-0">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <Link href="/shop" className="py-1 hover:text-[#101010] shrink-0">
            Shop All
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <span className="text-[#101010] truncate">{product.name}</span>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Multi-Image Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-3 sm:gap-4">
            <div className="flex sm:flex-col gap-2.5 sm:gap-3 overflow-x-auto sm:overflow-visible tbf-no-scrollbar pb-1 sm:pb-0">
              {product.images.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  aria-pressed={selectedImageIdx === idx}
                  className={`relative w-18 h-22 sm:w-24 sm:h-28 shrink-0 bg-white border transition-all cursor-pointer ${
                    selectedImageIdx === idx
                      ? "border-[#101010] ring-1 ring-[#C6A66B]"
                      : "border-[#E4DFD5] opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="relative flex-1 aspect-[4/4.2] sm:aspect-[3/4] bg-white border border-[#E4DFD5] overflow-hidden group">
              <Image
                src={activeImage}
                alt={product.name}
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1023px) 100vw, 55vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-[#101010]/85 text-[#F7F5F0] text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.2em] px-2.5 sm:px-3 py-1 sm:py-1.5">
                {product.style} · Demo Showcase
              </span>
              {product.images.length > 1 && (
                <span className="sm:hidden absolute bottom-3 right-3 bg-[#101010]/80 text-[#F7F5F0] text-[10px] tracking-[0.18em] px-2.5 py-1">
                  {selectedImageIdx + 1} / {product.images.length}
                </span>
              )}
            </div>
          </div>

          {/* Product Details & Purchase / Enquiry Controls */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6 min-w-0">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#856834] font-medium">
                {product.brandLine} · {product.sku}
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-4xl text-[#101010] leading-tight break-words">
                {product.name}
              </h1>

              <div className="mt-3.5 sm:mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="text-2xl font-semibold text-[#101010] whitespace-nowrap">
                  {formatAed(product.priceAed)}
                </span>
                <span className="text-xs text-[#5C5C5C]">
                  {product.availabilityLabel}
                </span>
              </div>
            </div>

            <div className="bg-white border border-[#E4DFD5] p-4 flex items-start gap-3">
              <Info className="h-4 w-4 text-[#C6A66B] shrink-0 mt-0.5" />
              <p className="text-xs text-[#5C5C5C] leading-relaxed">
                This listing uses clearly marked demonstration catalogue data.
                Exact stocked brands, serial availability, and final AED pricing
                are confirmed directly by our Dubai store.
              </p>
            </div>

            <p className="text-sm text-[#4A4A4A] leading-relaxed">
              {product.description}
            </p>

            {/* Quantity, Add to Bag, Wishlist */}
            <div ref={primaryCtaRef} className="pt-2 space-y-3">
              <div className="flex items-stretch gap-2.5 sm:gap-3">
                <div className="flex items-center border border-[#101010]/25 bg-white shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-12 flex items-center justify-center hover:bg-[#F7F5F0] cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 sm:w-10 text-center text-sm font-medium">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-12 flex items-center justify-center hover:bg-[#F7F5F0] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product.id, quantity, true)}
                  className="flex-1 min-w-0 h-12 px-4 bg-[#101010] text-[#F7F5F0] text-[11px] uppercase tracking-[0.2em] font-medium inline-flex items-center justify-center gap-2 hover:bg-[#1C1C1C] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4 text-[#C6A66B] shrink-0" />
                  <span className="truncate">Add to Bag</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={
                    wishlisted ? "Remove from wishlist" : "Add to wishlist"
                  }
                  className={`h-12 w-12 shrink-0 border flex items-center justify-center transition-colors cursor-pointer ${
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

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 border border-[#101010] bg-white text-[#101010] text-[11px] uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 hover:bg-[#101010] hover:text-[#F7F5F0] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#C6A66B] shrink-0" />
                <span>WhatsApp Stock &amp; Price Enquiry</span>
              </a>
            </div>

            {/* Technical Specifications */}
            <div className="pt-4">
              <h2 className="text-[11px] uppercase tracking-[0.24em] text-[#101010] font-semibold pb-3 border-b border-[#E4DFD5]">
                Showcase Specifications
              </h2>
              <dl className="divide-y divide-[#E4DFD5]">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="py-3 flex items-start justify-between gap-4 text-xs"
                  >
                    <dt className="text-[#666666] uppercase tracking-[0.14em] shrink-0">
                      {row.label}
                    </dt>
                    <dd className="text-[#101010] font-medium text-right min-w-0 break-words">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Showroom Card */}
            <div className="bg-[#101010] text-[#F7F5F0] p-5 flex items-start gap-3.5">
              <MapPin className="h-4 w-4 text-[#C6A66B] shrink-0 mt-1" />
              <div className="text-xs leading-relaxed min-w-0">
                <p className="font-medium text-white">
                  Inspect in Person — Dubai Showroom
                </p>
                <p className="text-[#A3A3A3] mt-1">
                  {BUSINESS_INFO.fullAddress} · Call {BUSINESS_INFO.phoneDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Timepieces */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-[#E4DFD5]">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#856834]">
                  Continue Exploring
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-[#101010]">
                  Related Timepieces
                </h2>
              </div>
              <Link
                href="/shop"
                className="min-h-[36px] inline-flex items-center text-[11px] uppercase tracking-[0.2em] border-b border-[#C6A66B] pb-0.5 hover:text-[#856834]"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Mobile Sticky Quick Purchase Bar (appears once primary CTA scrolls past) */}
      {showStickyCta && (
        <div className="fixed inset-x-0 bottom-0 z-30 lg:hidden bg-[#F7F5F0]/95 backdrop-blur-md border-t border-[#E4DFD5] px-4 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] shadow-[0_-10px_28px_-14px_rgba(16,16,16,0.28)]">
          <div className="flex items-center gap-2.5 max-w-[1440px] mx-auto">
            <div className="min-w-0 pr-1">
              <p className="font-serif text-sm text-[#101010] truncate">
                {product.name}
              </p>
              <p className="text-xs font-semibold text-[#101010] whitespace-nowrap">
                {formatAed(product.priceAed)}
              </p>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${product.name} on WhatsApp`}
              className="h-11 w-11 shrink-0 border border-[#101010] bg-white text-[#101010] flex items-center justify-center"
            >
              <MessageCircle className="h-4 w-4 text-[#C6A66B]" />
            </a>
            <button
              type="button"
              onClick={() => addToCart(product.id, quantity, true)}
              className="h-11 px-4 sm:px-5 shrink-0 bg-[#101010] text-[#F7F5F0] text-[10px] uppercase tracking-[0.18em] font-medium inline-flex items-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#C6A66B]" />
              Add to Bag
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
