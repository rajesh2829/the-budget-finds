"use client";

import React, { useMemo, useState } from "react";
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

  const hasActiveFilters =
    searchTerm.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedStyle !== "all" ||
    priceRange !== "all";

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
      <section className="bg-[#101010] text-[#F7F5F0] py-14 sm:py-20 border-b border-[#242424]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#C6A66B]">
            The Budget Finds · Dubai Catalogue
          </p>
          <div className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl text-white">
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
        className="bg-white border-b border-[#E4DFD5] py-4"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center gap-2 overflow-x-auto tbf-scroll">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 text-[10px] uppercase tracking-[0.2em] whitespace-nowrap border transition-colors cursor-pointer ${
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
                className={`px-4 py-2 text-[10px] uppercase tracking-[0.2em] whitespace-nowrap border transition-colors cursor-pointer ${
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
      <section className="py-10 sm:py-14 bg-[#F7F5F0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Search + Controls Bar */}
          <div className="bg-white border border-[#E4DFD5] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="h-4 w-4 text-[#929292] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search dial, case size, style, or SKU..."
                aria-label="Search showcase watches"
                className="w-full h-10 pl-10 pr-4 bg-[#F7F5F0] border border-[#E4DFD5] text-sm text-[#101010] placeholder:text-[#929292] focus:outline-none focus:border-[#101010]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Mobile filter toggle */}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((v) => !v)}
                className="lg:hidden h-10 px-4 border border-[#101010] text-[10px] uppercase tracking-[0.2em] inline-flex items-center gap-2 cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filters
              </button>

              {/* Desktop inline style filter */}
              <div className="hidden lg:flex items-center gap-3">
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                  Style
                </label>
                <select
                  value={selectedStyle}
                  onChange={(e) =>
                    setSelectedStyle(e.target.value as StyleTag | "all")
                  }
                  aria-label="Filter by watch style"
                  className="h-10 px-3 bg-[#F7F5F0] border border-[#E4DFD5] text-xs text-[#101010] focus:outline-none focus:border-[#101010]"
                >
                  <option value="all">All Styles</option>
                  {STYLES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>

                <label className="text-[10px] uppercase tracking-[0.2em] text-[#929292] ml-2">
                  Price
                </label>
                <select
                  value={priceRange}
                  onChange={(e) =>
                    setPriceRange(e.target.value as PriceRangeKey)
                  }
                  aria-label="Filter by AED price range"
                  className="h-10 px-3 bg-[#F7F5F0] border border-[#E4DFD5] text-xs text-[#101010] focus:outline-none focus:border-[#101010]"
                >
                  <option value="all">All AED Ranges</option>
                  <option value="under-750">Under AED 750</option>
                  <option value="750-1100">AED 750 – 1,100</option>
                  <option value="over-1100">AED 1,100+</option>
                </select>
              </div>

              <div className="flex items-center gap-2 ml-auto lg:ml-2">
                <label
                  htmlFor="shop-sort"
                  className="text-[10px] uppercase tracking-[0.2em] text-[#929292]"
                >
                  Sort
                </label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="h-10 px-3 bg-[#F7F5F0] border border-[#E4DFD5] text-xs text-[#101010] focus:outline-none focus:border-[#101010]"
                >
                  <option value="featured">Featured Showcase</option>
                  <option value="newest">Newest Showcase</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Mobile Expanded Filter Panel */}
          {mobileFiltersOpen && (
            <div className="lg:hidden mt-3 bg-white border border-[#E4DFD5] p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#929292] mb-1.5">
                  Style / Complication
                </label>
                <select
                  value={selectedStyle}
                  onChange={(e) =>
                    setSelectedStyle(e.target.value as StyleTag | "all")
                  }
                  className="w-full h-10 px-3 bg-[#F7F5F0] border border-[#E4DFD5] text-xs"
                >
                  <option value="all">All Styles</option>
                  {STYLES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#929292] mb-1.5">
                  Price Range (AED)
                </label>
                <select
                  value={priceRange}
                  onChange={(e) =>
                    setPriceRange(e.target.value as PriceRangeKey)
                  }
                  className="w-full h-10 px-3 bg-[#F7F5F0] border border-[#E4DFD5] text-xs"
                >
                  <option value="all">All AED Ranges</option>
                  <option value="under-750">Under AED 750</option>
                  <option value="750-1100">AED 750 – 1,100</option>
                  <option value="over-1100">AED 1,100+</option>
                </select>
              </div>
            </div>
          )}

          {/* Result Count & Clear Filters */}
          <div className="mt-6 mb-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#616161]">
            <p>
              Showing <strong className="text-[#101010]">{filteredProducts.length}</strong>{" "}
              {filteredProducts.length === 1 ? "timepiece" : "timepieces"}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#101010] border-b border-[#C6A66B] pb-0.5 hover:text-[#9c7e47] cursor-pointer"
              >
                <X className="h-3 w-3" />
                Reset All Filters
              </button>
            )}
          </div>

          {/* Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-[#E4DFD5] p-12 text-center">
              <h2 className="font-serif text-2xl text-[#101010]">
                No Showcase Watches Matched Your Selection
              </h2>
              <p className="mt-2 text-sm text-[#666666] max-w-md mx-auto">
                Try clearing one of your filters or reach out to our Dubai
                storefront via WhatsApp for specific timepiece requests.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="h-10 px-6 bg-[#101010] text-[#F7F5F0] text-[10px] uppercase tracking-[0.2em] cursor-pointer"
                >
                  Show All Showcase Watches
                </button>
                <a
                  href={BUSINESS_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-6 border border-[#101010] text-[#101010] text-[10px] uppercase tracking-[0.2em] inline-flex items-center"
                >
                  Ask Store via WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

