"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart, MessageCircle, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { buildWhatsAppUrl, formatAed } from "@/lib/business";

export default function WishlistPage() {
  const { wishlistProducts, addToCart } = useStore();

  const whatsappWishlistHref = buildWhatsAppUrl(
    [
      "Hello The Budget Finds Dubai, I saved these showcase watches on my wishlist and would like to check store availability:",
      "",
      ...wishlistProducts.map(
        (p, i) => `${i + 1}. ${p.name} (${p.sku}) — ${formatAed(p.priceAed)}`
      ),
    ].join("\n")
  );

  return (
    <div className="bg-[#F7F5F0] min-h-[75vh]">
      <section className="bg-[#101010] text-[#F7F5F0] py-10 sm:py-16 border-b border-[#242424]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C6A66B]">
              Personal Shortlist
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-5xl text-white">
              Saved Wishlist ({wishlistProducts.length})
            </h1>
          </div>

          {wishlistProducts.length > 0 && (
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  wishlistProducts.forEach((p, idx) =>
                    addToCart(p.id, 1, idx === wishlistProducts.length - 1)
                  )
                }
                className="w-full sm:w-auto min-h-[44px] px-6 bg-[#C6A66B] text-[#101010] text-[10px] uppercase tracking-[0.2em] font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#d4b67d] cursor-pointer"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Add All to Bag
              </button>
              <a
                href={whatsappWishlistHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] px-6 border border-white/25 text-[#F7F5F0] text-[10px] uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 hover:border-[#C6A66B]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#C6A66B]" />
                Enquire on WhatsApp
              </a>
            </div>
          )}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16">
        {wishlistProducts.length === 0 ? (
          <div className="bg-white border border-[#E4DFD5] p-8 sm:p-14 lg:p-16 text-center max-w-2xl mx-auto">
            <Heart
              className="h-12 w-12 text-[#C6A66B] mx-auto mb-5"
              strokeWidth={1.2}
            />
            <h2 className="font-serif text-2xl sm:text-3xl text-[#101010]">
              Your Wishlist Is Empty
            </h2>
            <p className="mt-3 text-sm text-[#5C5C5C] leading-relaxed">
              Save watches while browsing to compare dials, sizes, and showcase
              pricing before visiting Al Hudaiba Mall.
            </p>
            <Link
              href="/shop"
              className="mt-7 min-h-[48px] px-8 bg-[#101010] text-[#F7F5F0] text-[11px] uppercase tracking-[0.22em] font-medium inline-flex items-center justify-center gap-2 hover:bg-[#1C1C1C]"
            >
              Explore Watches
              <ArrowRight className="h-4 w-4 text-[#C6A66B]" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
