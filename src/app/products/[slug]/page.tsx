import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { WATCH_CATALOGUE } from "@/data/catalogue";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

export function generateStaticParams() {
  return WATCH_CATALOGUE.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = WATCH_CATALOGUE.find((p) => p.slug === slug);
  if (!product) {
    return { title: "Timepiece Not Found" };
  }
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = WATCH_CATALOGUE.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = WATCH_CATALOGUE.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category ||
        p.collections.some((c) => product.collections.includes(c)))
  ).slice(0, 4);

  return (
    <ProductDetailClient product={product} relatedProducts={relatedProducts} />
  );
}

