import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Shop Watches",
  description:
    "Browse men's, women's, classic, modern, and everyday watch showcase collections at The Budget Finds in Dubai, UAE.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-[#F7F5F0] flex items-center justify-center text-xs uppercase tracking-[0.22em] text-[#929292]">
          Loading Curated Showcase...
        </div>
      }
    >
      <ShopCatalogClient />
    </Suspense>
  );
}

