"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { WatchProduct } from "@/data/catalogue";
import { formatAed } from "@/lib/business";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: WatchProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useStore();
  const wishlisted = isWishlisted(product.id);

  return (
    <article className="group flex flex-col bg-white border border-[#E4DFD5] transition-all duration-500 hover:border-[#C6A66B]/60 hover:shadow-[0_18px_42px_-24px_rgba(16,16,16,0.28)]">
      {/* Studio Image Canvas */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F7F5F0]">
        <Link
          href={`/products/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Subtle Showcase Badge */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          <span className="inline-block bg-[#101010]/85 backdrop-blur-sm text-[#F7F5F0] text-[9px] uppercase tracking-[0.2em] px-2.5 py-1">
            {product.style} · Demo
          </span>
        </div>

        {/* Wishlist Action */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className={`absolute top-3 right-3 h-9 w-9 flex items-center justify-center border transition-all duration-300 ${
            wishlisted
              ? "bg-[#101010] border-[#101010] text-[#C6A66B]"
              : "bg-white/90 backdrop-blur-sm border-[#E4DFD5] text-[#101010] hover:border-[#101010]"
          }`}
        >
          <Heart
            className="h-4 w-4"
            fill={wishlisted ? "#C6A66B" : "none"}
            strokeWidth={1.6}
          />
        </button>

        {/* Quick View & Add to Bag Hover Bar */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-100 lg:opacity-0 lg:translate-y-2 transition-all duration-300 lg:group-hover:opacity-100 lg:group-hover:translate-y-0">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="flex-1 h-10 bg-white/95 backdrop-blur-sm border border-[#E4DFD5] text-[#101010] text-[10px] uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-1.5 hover:border-[#101010] transition-colors cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.6} />
            Quick View
          </button>
          <button
            type="button"
            onClick={() => addToCart(product.id, 1, true)}
            className="flex-1 h-10 bg-[#101010] text-[#F7F5F0] text-[10px] uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-1.5 hover:bg-[#1C1C1C] transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#C6A66B]" strokeWidth={1.6} />
            Add to Bag
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#929292] font-medium">
            {product.brandLine} · {product.specs.caseDiameter}
          </p>
          <Link href={`/products/${product.slug}`} className="block mt-1.5">
            <h3 className="font-serif text-lg leading-snug text-[#101010] group-hover:text-[#9c7e47] transition-colors">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1.5 text-xs text-[#616161] line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-[#F0ECE3] flex items-center justify-between">
          <div>
            <span className="text-sm font-semibold tracking-wide text-[#101010]">
              {formatAed(product.priceAed)}
            </span>
            <span className="block text-[10px] text-[#929292]">
              Est. Showcase Price
            </span>
          </div>
          <Link
            href={`/products/${product.slug}`}
            className="text-[10px] uppercase tracking-[0.2em] text-[#101010] border-b border-[#C6A66B] pb-0.5 hover:text-[#C6A66B] transition-colors"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}

