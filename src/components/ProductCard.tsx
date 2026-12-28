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
    <article className="group flex flex-col h-full min-w-0 w-full overflow-hidden bg-white border border-[#E4DFD5] transition-all duration-500 hover:border-[#C6A66B]/60 hover:shadow-[0_18px_42px_-24px_rgba(16,16,16,0.28)]">
      {/* Studio Image Canvas */}
      <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full overflow-hidden bg-[#F7F5F0]">
        <Link
          href={`/products/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 359px) 100vw, (max-width: 1023px) 50vw, 25vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Subtle Showcase Badge */}
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-col gap-1.5 pointer-events-none max-w-[calc(100%-3.75rem)]">
          <span className="inline-block bg-[#101010]/85 backdrop-blur-sm text-[#F7F5F0] text-[8px] sm:text-[9px] uppercase tracking-[0.16em] sm:tracking-[0.2em] px-2 py-1 truncate">
            {product.style} · Demo
          </span>
        </div>

        {/* Wishlist Action — 44x44 touch target */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className={`absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 h-11 w-11 flex items-center justify-center border transition-all duration-300 cursor-pointer ${
            wishlisted
              ? "bg-[#101010] border-[#101010] text-[#C6A66B]"
              : "bg-white/92 backdrop-blur-sm border-[#E4DFD5] text-[#101010] hover:border-[#101010]"
          }`}
        >
          <Heart
            className="h-4 w-4"
            fill={wishlisted ? "#C6A66B" : "none"}
            strokeWidth={1.6}
          />
        </button>

        {/* Desktop Hover Bar (lg+); touch devices use the clean card footer actions below */}
        <div className="hidden lg:flex absolute inset-x-3 bottom-3 items-center gap-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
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
      <div className="p-2.5 min-[375px]:p-3 sm:p-5 flex flex-col flex-1 justify-between gap-2.5 sm:gap-3 min-w-0">
        <div className="min-w-0">
          <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#666666] font-medium truncate">
            {product.brandLine} · {product.specs.caseDiameter}
          </p>
          <Link href={`/products/${product.slug}`} className="block mt-1 sm:mt-1.5">
            <h3 className="font-serif text-[15px] min-[375px]:text-base sm:text-lg leading-snug text-[#101010] group-hover:text-[#856834] transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <p className="hidden sm:line-clamp-2 mt-1.5 text-xs text-[#5C5C5C] leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="pt-2.5 sm:pt-3 border-t border-[#F0ECE3] flex items-center justify-between gap-1.5 sm:gap-2 min-w-0">
            <div className="min-w-0">
              <span className="text-xs min-[375px]:text-sm font-semibold tracking-wide text-[#101010] whitespace-nowrap block">
                {formatAed(product.priceAed)}
              </span>
              <span className="block text-[9px] sm:text-[10px] text-[#666666] truncate">
                Est. Showcase Price
              </span>
            </div>
            <Link
              href={`/products/${product.slug}`}
              className="text-[9.5px] min-[375px]:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#101010] border-b border-[#C6A66B] py-1 hover:text-[#856834] transition-colors shrink-0 whitespace-nowrap"
            >
              Details
            </Link>
          </div>

          {/* Mobile & Tablet Touch Action Bar (hidden on lg where hover overlay activates) */}
          <div className="flex lg:hidden items-center gap-1.5 pt-0.5 min-w-0 w-full">
            <button
              type="button"
              onClick={() => addToCart(product.id, 1, true)}
              className="flex-1 min-w-0 min-h-[38px] min-[375px]:min-h-[40px] px-1.5 min-[375px]:px-2 sm:px-3 bg-[#101010] text-[#F7F5F0] text-[8.5px] min-[375px]:text-[9px] min-[414px]:text-[9.5px] sm:text-[10px] uppercase tracking-[0.06em] min-[375px]:tracking-[0.08em] min-[414px]:tracking-[0.12em] sm:tracking-[0.16em] font-medium flex items-center justify-center gap-1 min-[414px]:gap-1.5 hover:bg-[#1C1C1C] transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-3 w-3 min-[375px]:h-3.5 min-[375px]:w-3.5 text-[#C6A66B] shrink-0" strokeWidth={1.6} />
              <span className="truncate whitespace-nowrap">Add to Bag</span>
            </button>
            <button
              type="button"
              onClick={() => openQuickView(product)}
              aria-label={`Quick view ${product.name}`}
              className="h-[38px] w-[38px] min-[375px]:h-10 min-[375px]:w-10 shrink-0 bg-[#F7F5F0] border border-[#E4DFD5] text-[#101010] flex items-center justify-center hover:border-[#101010] transition-colors cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5 min-[375px]:h-4 min-[375px]:w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
