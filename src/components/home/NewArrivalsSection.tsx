"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, Heart, ShoppingBag } from "lucide-react";
import { WATCH_CATALOGUE } from "@/data/catalogue";
import { formatAed } from "@/lib/business";
import { useStore } from "@/context/StoreContext";
import { Reveal } from "@/components/Reveal";

export function NewArrivalsSection() {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useStore();
  const arrivals = WATCH_CATALOGUE.filter((item) => item.isNewArrival);
  const leadPiece = arrivals[0];
  const secondaryPieces = arrivals.slice(1, 4);

  if (!leadPiece) return null;

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-white border-y border-[#E4DFD5]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#856834] font-medium">
                Editorial Arrivals
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl text-[#101010]">
                New Arrivals Showcase
              </h2>
            </div>
            <Link
              href="/shop?sort=newest"
              className="inline-flex items-center gap-2 min-h-[40px] text-[11px] uppercase tracking-[0.22em] text-[#101010] border-b border-[#C6A66B] pb-1 hover:text-[#856834] transition-colors self-start md:self-auto"
            >
              Explore Latest Finds
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Lead Editorial Feature */}
          <Reveal className="lg:col-span-6 flex">
            <article className="group w-full flex flex-col justify-between bg-[#101010] text-[#F7F5F0] border border-[#242424] overflow-hidden">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden">
                <Image
                  src={leadPiece.images[1] ?? leadPiece.images[0]}
                  alt={leadPiece.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/20 to-transparent" />
                <span className="absolute top-4 left-4 sm:top-5 sm:left-5 bg-[#101010]/85 border border-[#C6A66B]/40 text-[#C6A66B] text-[9px] uppercase tracking-[0.22em] px-3 py-1">
                  Featured Arrival · Demo
                </span>
              </div>

              <div className="p-5 sm:p-8 lg:p-10 flex flex-col gap-4 sm:gap-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                    {leadPiece.style} · {leadPiece.specs.caseDiameter}
                  </span>
                  <span className="text-base font-semibold text-[#C6A66B] whitespace-nowrap">
                    {formatAed(leadPiece.priceAed)}
                  </span>
                </div>

                <Link href={`/products/${leadPiece.slug}`}>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#F7F5F0] group-hover:text-[#C6A66B] transition-colors">
                    {leadPiece.name}
                  </h3>
                </Link>

                <p className="text-sm text-[#CFCAC0] leading-relaxed">
                  {leadPiece.description}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => addToCart(leadPiece.id, 1, true)}
                    className="flex-1 sm:flex-none min-w-0 min-h-[44px] px-4 sm:px-6 bg-[#C6A66B] text-[#101010] text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#d4b67d] transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate whitespace-nowrap">Add to Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openQuickView(leadPiece)}
                    className="min-w-0 min-h-[44px] px-3.5 sm:px-5 border border-white/25 text-[#F7F5F0] text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] inline-flex items-center justify-center gap-1.5 sm:gap-2 hover:border-[#C6A66B] transition-colors cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5 shrink-0" />
                    <span className="whitespace-nowrap">Quick View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(leadPiece.id)}
                    aria-label="Save featured arrival to wishlist"
                    className="h-11 w-11 shrink-0 border border-white/25 flex items-center justify-center hover:border-[#C6A66B] transition-colors cursor-pointer"
                  >
                    <Heart
                      className="h-4 w-4 text-[#C6A66B]"
                      fill={isWishlisted(leadPiece.id) ? "#C6A66B" : "none"}
                    />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Editorial Stacked Showcase List */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4 sm:gap-6">
            {secondaryPieces.map((piece, idx) => {
              const saved = isWishlisted(piece.id);
              return (
                <Reveal key={piece.id} delayMs={idx * 70}>
                  <article className="group flex flex-col sm:flex-row bg-[#F7F5F0] border border-[#E4DFD5] hover:border-[#C6A66B]/60 transition-all duration-300">
                    <Link
                      href={`/products/${piece.slug}`}
                      className="relative w-full sm:w-44 aspect-[4/3] sm:aspect-[3/4] shrink-0 overflow-hidden bg-white"
                    >
                      <Image
                        src={piece.images[0]}
                        alt={piece.name}
                        fill
                        sizes="(max-width: 639px) 100vw, 180px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>

                    <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-4 min-w-0">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] uppercase tracking-[0.18em] text-[#666666] truncate">
                            {piece.style} · {piece.specs.caseDiameter} · Demo
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(piece.id)}
                            aria-label={
                              saved
                                ? `Remove ${piece.name} from wishlist`
                                : `Save ${piece.name} to wishlist`
                            }
                            className="h-11 w-11 -mr-2.5 -my-2 flex items-center justify-center text-[#101010] hover:text-[#856834] cursor-pointer shrink-0"
                          >
                            <Heart
                              className="h-4 w-4"
                              fill={saved ? "#C6A66B" : "none"}
                            />
                          </button>
                        </div>

                        <Link href={`/products/${piece.slug}`} className="block mt-1">
                          <h3 className="font-serif text-xl sm:text-2xl text-[#101010] group-hover:text-[#856834] transition-colors">
                            {piece.name}
                          </h3>
                        </Link>
                        <p className="mt-1.5 text-xs text-[#5C5C5C] leading-relaxed">
                          {piece.shortDescription}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E4DFD5]">
                        <span className="text-sm font-semibold text-[#101010] whitespace-nowrap">
                          {formatAed(piece.priceAed)}
                        </span>
                        <div className="flex items-center gap-2 w-full sm:w-auto min-w-0">
                          <button
                            type="button"
                            onClick={() => openQuickView(piece)}
                            className="flex-1 sm:flex-none min-w-0 min-h-[42px] px-2.5 sm:px-3.5 border border-[#101010]/20 bg-white text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.18em] whitespace-nowrap hover:border-[#101010] transition-colors cursor-pointer"
                          >
                            Quick View
                          </button>
                          <button
                            type="button"
                            onClick={() => addToCart(piece.id, 1, true)}
                            className="flex-1 sm:flex-none min-w-0 min-h-[42px] px-2.5 sm:px-4 bg-[#101010] text-[#F7F5F0] text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.18em] whitespace-nowrap hover:bg-[#1C1C1C] transition-colors cursor-pointer"
                          >
                            Add to Bag
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
