"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Info,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  CollectionSlug,
  FEATURED_COLLECTIONS,
  StyleTag,
  WATCH_CATALOGUE,
} from "@/data/catalogue";
import { ProductCard } from "@/components/ProductCard";
import { BUSINESS_INFO } from "@/lib/business";
import { useBodyScrollLock } from "@/lib/scrollLock";

type PriceRangeKey = "all" | "under-750" | "750-1100" | "over-1100";
type SortKey = "featured" | "price-asc" | "price-desc" | "newest";

const STYLES: StyleTag[] = [
  "Dress",
  "Sport",
  "Chronograph",
  "Diver",
  "GMT",
  "Minimalist",
];

const PRICE_OPTIONS: { key: PriceRangeKey; label: string }[] = [
  { key: "all", label: "All AED Ranges" },
  { key: "under-750", label: "Under AED 750" },
  { key: "750-1100", label: "AED 750 – 1,100" },
  { key: "over-1100", label: "AED 1,100+" },
];

export function ShopCatalogClient() {
  const searchParams = useSearchParams();
  const paramsKey = searchParams.toString();

  return (
    <ShopCatalogInner
      key={paramsKey}
      initialCategory={
        (searchParams.get("category") as CollectionSlug | null) ?? "all"
      }
      initialStyle={(searchParams.get("style") as StyleTag | null) ?? "all"}
      initialQuery={searchParams.get("q") ?? ""}
      initialSort={(searchParams.get("sort") as SortKey | null) ?? "featured"}
    />
  );
}

function ShopCatalogInner({
  initialCategory,
  initialStyle,
  initialQuery,
  initialSort,
}: {
  initialCategory: CollectionSlug | "all";
  initialStyle: StyleTag | "all";
  initialQuery: string;
  initialSort: SortKey;
}) {
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<
    CollectionSlug | "all"
  >(initialCategory);
  const [selectedStyle, setSelectedStyle] = useState<StyleTag | "all">(
    initialStyle
  );
  const [priceRange, setPriceRange] = useState<PriceRangeKey>("all");
  const [sortBy, setSortBy] = useState<SortKey>(initialSort);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useBodyScrollLock(mobileFiltersOpen);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileFiltersOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileFiltersOpen]);

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    const matches = WATCH_CATALOGUE.filter((item) => {
      if (
        selectedCategory !== "all" &&
        !item.collections.includes(selectedCategory)
      ) {
        return false;
      }

      if (selectedStyle !== "all" && item.style !== selectedStyle) {
        return false;
      }

      if (priceRange === "under-750" && item.priceAed >= 750) return false;
      if (
        priceRange === "750-1100" &&
        (item.priceAed < 750 || item.priceAed > 1100)
      ) {
        return false;
      }
      if (priceRange === "over-1100" && item.priceAed <= 1100) return false;

      if (q) {
        const haystack = [
          item.name,
          item.sku,
          item.style,
          item.brandLine,
          item.shortDescription,
          item.specs.dialFinish,
          item.specs.caseMaterial,
          item.specs.strapOrBracelet,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...matches].sort((a, b) => {
      if (sortBy === "price-asc") return a.priceAed - b.priceAed;
      if (sortBy === "price-desc") return b.priceAed - a.priceAed;
      if (sortBy === "newest") return b.releasedOrder - a.releasedOrder;
      return (
        Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)) ||
        b.releasedOrder - a.releasedOrder
      );
    });
  }, [searchTerm, selectedCategory, selectedStyle, priceRange, sortBy]);

  const activeFilterCount =
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedStyle !== "all" ? 1 : 0) +
    (priceRange !== "all" ? 1 : 0);

  const hasActiveFilters =
    searchTerm.trim() !== "" || activeFilterCount > 0;

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setSelectedStyle("all");
    setPriceRange("all");
    setSortBy("featured");
  };

  return (
    <div>
      {/* Editorial Page Header */}
      <section className="bg-[#101010] text-[#F7F5F0] py-10 sm:py-16 lg:py-20 border-b border-[#242424]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#C6A66B]">
            The Budget Finds · Dubai Catalogue
          </p>
          <div className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="font-serif text-3xl sm:text-5xl text-white leading-tight">
                Curated Watch Showcase
              </h1>
              <p className="mt-3 text-sm text-[#CFCAC0] max-w-2xl leading-relaxed">
                Explore our men&apos;s, women&apos;s, classic, modern, and
                everyday horology edits. Connect directly on WhatsApp to confirm
                live in-store stock at Al Hudaiba Mall.
              </p>
            </div>

            {/* Transparent Demo Catalogue Notice */}
            <div className="bg-[#1C1C1C] border border-[#2C2C2C] p-4 max-w-md flex items-start gap-3">
              <Info className="h-4 w-4 text-[#C6A66B] shrink-0 mt-0.5" />
              <p className="text-xs text-[#CFCAC0] leading-relaxed">
                <strong className="text-white font-medium">
                  Demonstration Showcase Data:
                </strong>{" "}
                Items, references, and AED figures below are temporary showcase
                examples until the store owner supplies final catalogue stock.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Quick-Jump Pills */}
      <section
        id="collections"
        className="scroll-mt-28 bg-white border-b border-[#E4DFD5] py-3.5 sm:py-4"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center gap-2 overflow-x-auto tbf-no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`min-h-[40px] px-4 py-2 text-[10px] uppercase tracking-[0.18em] whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
              selectedCategory === "all"
                ? "bg-[#101010] text-[#F7F5F0] border-[#101010]"
                : "bg-[#F7F5F0] text-[#101010] border-[#E4DFD5] hover:border-[#101010]"
            }`}
          >
            All Watches ({WATCH_CATALOGUE.length})
          </button>
          {FEATURED_COLLECTIONS.map((col) => {
            const count = WATCH_CATALOGUE.filter((p) =>
              p.collections.includes(col.slug)
            ).length;
            const active = selectedCategory === col.slug;
            return (
              <button
                key={col.slug}
                type="button"
                onClick={() => setSelectedCategory(col.slug)}
                className={`min-h-[40px] px-4 py-2 text-[10px] uppercase tracking-[0.18em] whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
                  active
                    ? "bg-[#101010] text-[#F7F5F0] border-[#101010]"
                    : "bg-[#F7F5F0] text-[#101010] border-[#E4DFD5] hover:border-[#101010]"
                }`}
              >
                {col.title} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Filter Toolbar + Product Grid */}
      <section className="py-8 sm:py-12 lg:py-14 bg-[#F7F5F0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Search + Controls Bar */}
          <div className="bg-white border border-[#E4DFD5] p-3.5 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4">
            <div className="relative flex-1 lg:max-w-md">
              <Search className="h-4 w-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search dial, case size, style, or SKU..."
                aria-label="Search showcase watches"
                className="w-full h-11 pl-10 pr-10 bg-[#F7F5F0] border border-[#E4DFD5] text-base sm:text-sm text-[#101010] placeholder:text-[#666666] focus:outline-none focus:border-[#101010]"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search query"
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 flex items-center justify-center text-[#666666] hover:text-[#101010] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-2 sm:gap-3 min-w-0">
              {/* Mobile & Tablet Filter Drawer Trigger */}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                aria-expanded={mobileFiltersOpen}
                aria-controls="mobile-shop-filters"
                className="lg:hidden min-h-[44px] px-3.5 sm:px-4 border border-[#101010] bg-white text-[#101010] text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.2em] font-medium inline-flex items-center gap-2 cursor-pointer shrink-0"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>
                  Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
                </span>
              </button>

              {/* Desktop inline style & price filters */}
              <div className="hidden lg:flex items-center gap-3">
                <label
                  htmlFor="shop-style-desktop"
                  className="text-[10px] uppercase tracking-[0.2em] text-[#666666]"
                >
                  Style
                </label>
                <select
                  id="shop-style-desktop"
                  value={selectedStyle}
                  onChange={(e) =>
                    setSelectedStyle(e.target.value as StyleTag | "all")
                  }
                  className="h-10 px-3 bg-[#F7F5F0] border border-[#E4DFD5] text-xs text-[#101010] focus:outline-none focus:border-[#101010]"
                >
                  <option value="all">All Styles</option>
                  {STYLES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>

                <label
                  htmlFor="shop-price-desktop"
                  className="text-[10px] uppercase tracking-[0.2em] text-[#666666] ml-2"
                >
                  Price
                </label>
                <select
                  id="shop-price-desktop"
                  value={priceRange}
                  onChange={(e) =>
                    setPriceRange(e.target.value as PriceRangeKey)
                  }
                  className="h-10 px-3 bg-[#F7F5F0] border border-[#E4DFD5] text-xs text-[#101010] focus:outline-none focus:border-[#101010]"
                >
                  {PRICE_OPTIONS.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 flex-1 lg:flex-none justify-end min-w-0">
                <label
                  htmlFor="shop-sort"
                  className="text-[10px] uppercase tracking-[0.18em] text-[#666666] shrink-0 hidden min-[375px]:inline"
                >
                  Sort
                </label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  aria-label="Sort watches"
                  className="h-11 lg:h-10 w-full sm:w-auto min-w-0 max-w-[175px] sm:max-w-none px-2.5 sm:px-3 bg-[#F7F5F0] border border-[#E4DFD5] text-base sm:text-xs text-[#101010] focus:outline-none focus:border-[#101010]"
                >
                  <option value="featured">Featured Showcase</option>
                  <option value="newest">Newest Showcase</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Result Count & Active Filter Chips */}
          <div className="mt-5 mb-5 sm:mt-6 sm:mb-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#5C5C5C]">
            <div className="flex flex-wrap items-center gap-2">
              <p className="mr-1">
                Showing{" "}
                <strong className="text-[#101010]">
                  {filteredProducts.length}
                </strong>{" "}
                {filteredProducts.length === 1 ? "timepiece" : "timepieces"}
              </p>

              {selectedCategory !== "all" && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className="min-h-[32px] px-2.5 py-1 bg-white border border-[#E4DFD5] text-[10px] uppercase tracking-[0.15em] text-[#101010] inline-flex items-center gap-1.5 hover:border-[#101010] cursor-pointer"
                >
                  <span>
                    {FEATURED_COLLECTIONS.find((c) => c.slug === selectedCategory)
                      ?.title ?? selectedCategory}
                  </span>
                  <X className="h-3 w-3" />
                </button>
              )}

              {selectedStyle !== "all" && (
                <button
                  type="button"
                  onClick={() => setSelectedStyle("all")}
                  className="min-h-[32px] px-2.5 py-1 bg-white border border-[#E4DFD5] text-[10px] uppercase tracking-[0.15em] text-[#101010] inline-flex items-center gap-1.5 hover:border-[#101010] cursor-pointer"
                >
                  <span>{selectedStyle}</span>
                  <X className="h-3 w-3" />
                </button>
              )}

              {priceRange !== "all" && (
                <button
                  type="button"
                  onClick={() => setPriceRange("all")}
                  className="min-h-[32px] px-2.5 py-1 bg-white border border-[#E4DFD5] text-[10px] uppercase tracking-[0.15em] text-[#101010] inline-flex items-center gap-1.5 hover:border-[#101010] cursor-pointer"
                >
                  <span>
                    {PRICE_OPTIONS.find((o) => o.key === priceRange)?.label}
                  </span>
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1.5 min-h-[36px] text-[10px] uppercase tracking-[0.2em] text-[#101010] border-b border-[#C6A66B] pb-0.5 hover:text-[#856834] cursor-pointer"
              >
                <X className="h-3 w-3" />
                Reset All Filters
              </button>
            )}
          </div>

          {/* Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-[#E4DFD5] p-8 sm:p-12 text-center">
              <h2 className="font-serif text-2xl text-[#101010]">
                No Showcase Watches Matched Your Selection
              </h2>
              <p className="mt-2 text-sm text-[#5C5C5C] max-w-md mx-auto">
                Try clearing one of your filters or reach out to our Dubai
                storefront via WhatsApp for specific timepiece requests.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="min-h-[44px] px-6 bg-[#101010] text-[#F7F5F0] text-[10px] uppercase tracking-[0.2em] cursor-pointer"
                >
                  Show All Showcase Watches
                </button>
                <a
                  href={BUSINESS_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-6 border border-[#101010] text-[#101010] text-[10px] uppercase tracking-[0.2em] inline-flex items-center justify-center"
                >
                  Ask Store via WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Mobile & Tablet Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          id="mobile-shop-filters"
          className="fixed inset-0 z-50 bg-[#101010]/70 backdrop-blur-sm flex items-end sm:items-stretch sm:justify-end lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Showcase Watches"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="w-full sm:max-w-md max-h-[88dvh] sm:max-h-none sm:h-dvh bg-[#F7F5F0] text-[#101010] flex flex-col justify-between shadow-2xl animate-sheet-up sm:animate-drawer-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 sm:py-5 bg-white border-b border-[#E4DFD5] flex items-center justify-between pt-[max(1rem,env(safe-area-inset-top))]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#856834]">
                  Refine Selection
                </p>
                <h2 className="font-serif text-2xl text-[#101010]">
                  Filters &amp; Sorting
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="h-11 w-11 border border-[#E4DFD5] flex items-center justify-center hover:border-[#101010] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-6 tbf-scroll">
              {/* Style Filter Pills */}
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#666666] mb-3 font-medium">
                  Style / Complication
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedStyle("all")}
                    className={`min-h-[42px] px-3.5 text-[11px] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                      selectedStyle === "all"
                        ? "bg-[#101010] text-[#F7F5F0] border-[#101010]"
                        : "bg-white text-[#101010] border-[#E4DFD5]"
                    }`}
                  >
                    All Styles
                  </button>
                  {STYLES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setSelectedStyle(st)}
                      className={`min-h-[42px] px-3.5 text-[11px] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                        selectedStyle === st
                          ? "bg-[#101010] text-[#F7F5F0] border-[#101010]"
                          : "bg-white text-[#101010] border-[#E4DFD5]"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter Pills */}
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#666666] mb-3 font-medium">
                  Showcase Price Range (AED)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {PRICE_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setPriceRange(opt.key)}
                      className={`min-h-[44px] px-3 text-xs border transition-colors cursor-pointer text-left ${
                        priceRange === opt.key
                          ? "bg-[#101010] text-[#F7F5F0] border-[#101010]"
                          : "bg-white text-[#101010] border-[#E4DFD5]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort Order */}
              <div>
                <label
                  htmlFor="mobile-filter-sort"
                  className="block text-[10px] uppercase tracking-[0.22em] text-[#666666] mb-2.5 font-medium"
                >
                  Sort Order
                </label>
                <select
                  id="mobile-filter-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="w-full h-11 px-3.5 bg-white border border-[#E4DFD5] text-base text-[#101010] focus:outline-none focus:border-[#101010]"
                >
                  <option value="featured">Featured Showcase</option>
                  <option value="newest">Newest Showcase</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] bg-white border-t border-[#E4DFD5] flex items-center gap-3">
              <button
                type="button"
                onClick={clearAllFilters}
                className="min-h-[46px] px-5 border border-[#101010] text-[#101010] text-[10px] uppercase tracking-[0.2em] font-medium cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 min-h-[46px] bg-[#101010] text-[#F7F5F0] text-[10px] uppercase tracking-[0.2em] font-semibold cursor-pointer"
              >
                Show {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "Timepiece" : "Timepieces"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
