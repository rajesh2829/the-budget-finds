"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WATCH_CATALOGUE } from "@/data/catalogue";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

export function BestSellersSection() {
  const bestSellers = WATCH_CATALOGUE.filter((item) => item.isBestSeller);

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-[#F7F5F0]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-8 sm:pb-10 border-b border-[#E4DFD5]">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#856834] font-medium">
                Curated Showcase Selection
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl text-[#101010] tracking-tight">
                Signature Best Sellers
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="text-xs text-[#5C5C5C] max-w-md leading-relaxed">
                Demonstration showcase pieces illustrating silhouette, dial
                craft, and accessible AED positioning. Live stock is confirmed
                directly with our Dubai store.
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 min-h-[40px] text-[11px] uppercase tracking-[0.22em] text-[#101010] border-b border-[#101010] pb-1 hover:text-[#856834] hover:border-[#C6A66B] transition-colors shrink-0 self-start sm:self-auto"
              >
                View All Watches
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {bestSellers.map((product, idx) => (
            <Reveal key={product.id} delayMs={idx * 60} className="h-full min-w-0">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
