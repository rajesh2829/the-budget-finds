"use client";

import React, { useState } from "react";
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

  const wishlisted = isWishlisted(product.id);
  const activeImage = product.images[selectedImageIdx] ?? product.images[0];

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
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3.5 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#929292] overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-[#101010]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <Link href="/shop" className="hover:text-[#101010]">
            Shop All
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <span className="text-[#101010] truncate">{product.name}</span>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Multi-Image Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible">
              {product.images.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  className={`relative w-20 h-24 sm:w-24 sm:h-28 shrink-0 bg-white border transition-all cursor-pointer ${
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

            <div className="relative flex-1 aspect-[3/4] bg-white border border-[#E4DFD5] overflow-hidden group">
              <Image
                src={activeImage}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 bg-[#101010]/85 text-[#F7F5F0] text-[10px] uppercase tracking-[0.2em] px-3 py-1.5">
                {product.style} · Demo Showcase
              </span>
            </div>
          </div>

          {/* Product Details & Purchase / Enquiry Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#9c7e47] font-medium">
                {product.brandLine} · {product.sku}
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-4xl text-[#101010] leading-tight">
                {product.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-4">
                <span className="text-2xl font-semibold text-[#101010]">
                  {formatAed(product.priceAed)}
                </span>
                <span className="text-xs text-[#666666]">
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
            <div className="pt-2 space-y-3">
              <div className="flex items-stretch gap-3">
                <div className="flex items-center border border-[#101010]/25 bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-12 flex items-center justify-center hover:bg-[#F7F5F0] cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium">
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
                  className="flex-1 h-12 bg-[#101010] text-[#F7F5F0] text-[11px] uppercase tracking-[0.22em] font-medium inline-flex items-center justify-center gap-2 hover:bg-[#1C1C1C] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4 text-[#C6A66B]" />
                  Add to Bag
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={
                    wishlisted ? "Remove from wishlist" : "Add to wishlist"
                  }
                  className={`h-12 w-12 border flex items-center justify-center transition-colors cursor-pointer ${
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
                className="w-full h-12 border border-[#101010] bg-white text-[#101010] text-[11px] uppercase tracking-[0.22em] font-medium flex items-center justify-center gap-2 hover:bg-[#101010] hover:text-[#F7F5F0] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#C6A66B]" />
                WhatsApp Stock &amp; Price Enquiry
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
                    className="py-3 flex items-center justify-between gap-4 text-xs"
                  >
                    <dt className="text-[#929292] uppercase tracking-[0.14em]">
                      {row.label}
                    </dt>
                    <dd className="text-[#101010] font-medium text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Showroom Card */}
            <div className="bg-[#101010] text-[#F7F5F0] p-5 flex items-start gap-3.5">
              <MapPin className="h-4 w-4 text-[#C6A66B] shrink-0 mt-1" />
              <div className="text-xs leading-relaxed">
                <p className="font-medium text-white">
                  Inspect in Person — Dubai Showroom
                </p>
                <p className="text-[#929292] mt-1">
                  {BUSINESS_INFO.fullAddress} · Call {BUSINESS_INFO.phoneDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Timepieces */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-16 border-t border-[#E4DFD5]">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#9c7e47]">
                  Continue Exploring
                </p>
                <h2 className="mt-1 font-serif text-3xl text-[#101010]">
                  Related Timepieces
                </h2>
              </div>
              <Link
                href="/shop"
                className="text-[11px] uppercase tracking-[0.2em] border-b border-[#C6A66B] pb-0.5 hover:text-[#9c7e47]"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

