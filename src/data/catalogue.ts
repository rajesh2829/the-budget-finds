export type CollectionSlug =
  | "mens"
  | "womens"
  | "classic"
  | "modern"
  | "everyday";

export type StyleTag =
  | "Dress"
  | "Sport"
  | "Chronograph"
  | "Diver"
  | "GMT"
  | "Minimalist";

export interface WatchSpecs {
  caseDiameter: string;
  caseMaterial: string;
  movement: string;
  crystal: string;
  waterResistance: string;
  strapOrBracelet: string;
  dialFinish: string;
}

export interface WatchProduct {
  id: string;
  slug: string;
  sku: string;
  name: string;
  /** Clearly indicates curated style line; real brand inventory is supplied by store owner */
  brandLine: string;
  category: CollectionSlug;
  collections: CollectionSlug[];
  style: StyleTag;
  /** Demonstration price in AED pending owner catalogue confirmation */
  priceAed: number;
  availabilityLabel: string;
  isDemo: true;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  releasedOrder: number;
  shortDescription: string;
  description: string;
  images: string[];
  specs: WatchSpecs;
}

export interface FeaturedCollection {
  slug: CollectionSlug;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  href: string;
}

export const FEATURED_COLLECTIONS: FeaturedCollection[] = [
  {
    slug: "mens",
    title: "Men's Watches",
    subtitle: "Architectural Presence",
    description:
      "Balanced proportions, brushed steel cases, and refined chronographs curated for daily wear and evening tailoring.",
    image: "/images/col-mens.jpg",
    href: "/shop?category=mens",
  },
  {
    slug: "womens",
    title: "Women's Watches",
    subtitle: "Understated Luminance",
    description:
      "Slim silhouettes, champagne-gold tones, and fluid link or mesh bracelets designed for effortless elegance.",
    image: "/images/col-womens.jpg",
    href: "/shop?category=womens",
  },
  {
    slug: "classic",
    title: "Classic Collection",
    subtitle: "Enduring Dress Codes",
    description:
      "Clean sunburst dials, slender indices, and stitched leather straps inspired by mid-century dress watchmaking.",
    image: "/images/col-classic.jpg",
    href: "/shop?category=classic",
  },
  {
    slug: "modern",
    title: "Modern Collection",
    subtitle: "Contemporary Geometry",
    description:
      "Integrated bracelets, crisp bevelled edges, and monochrome dials tailored for Dubai's modern pace.",
    image: "/images/watch-2.jpg",
    href: "/shop?category=modern",
  },
  {
    slug: "everyday",
    title: "Everyday Essentials",
    subtitle: "Smart Daily Finds",
    description:
      "Versatile, readable timepieces that transition seamlessly from weekday meetings to weekend gatherings.",
    image: "/images/watch-1.jpg",
    href: "/shop?category=everyday",
  },
];

/**
 * DEMONSTRATION SHOWCASE CATALOGUE
 * Marked clearly in the UI (`isDemo: true`) until the store owner supplies
 * verified inventory SKUs, stocked brands, live AED prices, and real availability.
 */
export const WATCH_CATALOGUE: WatchProduct[] = [
  {
    id: "tbf-demo-01",
    slug: "al-mina-champagne-dress-39",
    sku: "TBF-DEMO-001",
    name: "Al Mina Dress 39mm — Champagne & Cognac",
    brandLine: "Curated Showcase Line",
    category: "classic",
    collections: ["mens", "classic", "everyday"],
    style: "Dress",
    priceAed: 780,
    availabilityLabel: "Showcase Preview — Confirm Store Stock",
    isDemo: true,
    isBestSeller: true,
    isNewArrival: false,
    releasedOrder: 6,
    shortDescription:
      "Warm champagne-gold toned bezel, silver-ivory sunburst dial, and cognac stitched leather strap.",
    description:
      "A study in restrained dress proportions. The Al Mina Dress 39mm demonstration timepiece pairs a luminous silver-ivory sunburst dial with slim gold-toned baton indices and a supple cognac leather strap for refined everyday elegance.",
    images: ["/images/watch-1.jpg", "/images/col-classic.jpg", "/images/promo-atelier.jpg"],
    specs: {
      caseDiameter: "39 mm",
      caseMaterial: "316L Stainless Steel (Champagne PVD)",
      movement: "Quartz / Automatic (Showcase Spec)",
      crystal: "Domed Mineral / Sapphire-Coated",
      waterResistance: "50 m (5 ATM)",
      strapOrBracelet: "Cognac Stitched Leather, 20 mm",
      dialFinish: "Silver-Ivory Sunburst",
    },
  },
  {
    id: "tbf-demo-02",
    slug: "obsidian-integrated-steel-40",
    sku: "TBF-DEMO-002",
    name: "Obsidian Integrated 40mm — Brushed Steel",
    brandLine: "Curated Showcase Line",
    category: "modern",
    collections: ["mens", "modern", "everyday"],
    style: "Sport",
    priceAed: 950,
    availabilityLabel: "Showcase Preview — Confirm Store Stock",
    isDemo: true,
    isBestSeller: true,
    isNewArrival: true,
    releasedOrder: 8,
    shortDescription:
      "Integrated brushed steel bracelet with deep obsidian dial and subtle champagne-gold sweep hand.",
    description:
      "Sculpted architectural links meet a deeply textured obsidian dial. Designed around an integrated silhouette that sits flat on the wrist, finished with satin brushing and polished chamfered bevels.",
    images: ["/images/watch-2.jpg", "/images/hero-watch.jpg", "/images/promo-atelier.jpg"],
    specs: {
      caseDiameter: "40 mm",
      caseMaterial: "Brushed 316L Stainless Steel",
      movement: "Automatic / Quartz (Showcase Spec)",
      crystal: "Flat Sapphire-Coated Crystal",
      waterResistance: "100 m (10 ATM)",
      strapOrBracelet: "Integrated Brushed Steel Bracelet",
      dialFinish: "Obsidian Textured Matte",
    },
  },
  {
    id: "tbf-demo-03",
    slug: "ivory-petite-link-28",
    sku: "TBF-DEMO-003",
    name: "Ivory Petite 28mm — Two-Tone Bracelet",
    brandLine: "Curated Showcase Line",
    category: "womens",
    collections: ["womens", "classic", "everyday"],
    style: "Dress",
    priceAed: 690,
    availabilityLabel: "Showcase Preview — Confirm Store Stock",
    isDemo: true,
    isBestSeller: true,
    isNewArrival: false,
    releasedOrder: 5,
    shortDescription:
      "Delicate two-tone steel and champagne-gold bracelet framing a warm pearl-ivory dial.",
    description:
      "Proportionally balanced for slimmer wrists, this showcase piece blends warm champagne-gold accents with brushed steel links and a soft ivory dial that catches natural light without visual clutter.",
    images: ["/images/watch-3.jpg", "/images/col-womens.jpg"],
    specs: {
      caseDiameter: "28 mm",
      caseMaterial: "316L Steel & Champagne-Gold Bezel",
      movement: "Slim Japanese Quartz (Showcase Spec)",
      crystal: "Scratch-Resistant Mineral",
      waterResistance: "30 m (3 ATM)",
      strapOrBracelet: "Two-Tone Articulated Link Bracelet",
      dialFinish: "Warm Pearl-Ivory",
    },
  },
  {
    id: "tbf-demo-04",
    slug: "hudaiba-diver-ceramic-41",
    sku: "TBF-DEMO-004",
    name: "Al Hudaiba Sport Diver 41mm — Noir Bezel",
    brandLine: "Curated Showcase Line",
    category: "mens",
    collections: ["mens", "modern"],
    style: "Diver",
    priceAed: 1180,
    availabilityLabel: "Showcase Preview — Confirm Store Stock",
    isDemo: true,
    isBestSeller: true,
    isNewArrival: true,
    releasedOrder: 7,
    shortDescription:
      "Unidirectional matte black bezel, luminous baton markers, and solid brushed steel three-link bracelet.",
    description:
      "Built with crisp legibility and balanced wrist weight, this sport diver showcase watch contrasts a matte ceramic-style bezel with high-contrast luminous indices for effortless day-to-night wear.",
    images: ["/images/watch-4.jpg", "/images/hero-watch.jpg"],
    specs: {
      caseDiameter: "41 mm",
      caseMaterial: "316L Stainless Steel",
      movement: "Automatic / Quartz (Showcase Spec)",
      crystal: "Flat Crystal with AR Coating",
      waterResistance: "100 m – 200 m (Showcase Spec)",
      strapOrBracelet: "Solid Brushed Steel Oyster-Style",
      dialFinish: "Deep Matte Obsidian",
    },
  },
  {
    id: "tbf-demo-05",
    slug: "solstice-cushion-milanese-30",
    sku: "TBF-DEMO-005",
    name: "Solstice Cushion 30mm — Olive & Gold Mesh",
    brandLine: "Curated Showcase Line",
    category: "womens",
    collections: ["womens", "modern"],
    style: "Minimalist",
    priceAed: 740,
    availabilityLabel: "Showcase Preview — Confirm Store Stock",
    isDemo: true,
    isBestSeller: false,
    isNewArrival: true,
    releasedOrder: 9,
    shortDescription:
      "Soft cushion champagne-gold case paired with a muted olive-champagne dial and Milanese mesh.",
    description:
      "A contemporary nod to vintage cushion-case silhouettes. The fluid Milanese mesh bracelet conforms comfortably to the wrist while the olive-champagne sunburst dial delivers quiet distinction.",
    images: ["/images/watch-5.jpg", "/images/col-womens.jpg"],
    specs: {
      caseDiameter: "30 mm",
      caseMaterial: "Champagne-Gold Plated Steel",
      movement: "Two-Hand Quartz (Showcase Spec)",
      crystal: "Bevelled Mineral Crystal",
      waterResistance: "30 m (3 ATM)",
      strapOrBracelet: "Fine Milanese Gold Mesh",
      dialFinish: "Muted Olive-Champagne Sunburst",
    },
  },
  {
    id: "tbf-demo-06",
    slug: "meridian-gmt-anthracite-40",
    sku: "TBF-DEMO-006",
    name: "Meridian Dual-Time 40mm — Anthracite GMT",
    brandLine: "Curated Showcase Line",
    category: "modern",
    collections: ["mens", "modern", "everyday"],
    style: "GMT",
    priceAed: 1290,
    availabilityLabel: "Showcase Preview — Confirm Store Stock",
    isDemo: true,
    isBestSeller: false,
    isNewArrival: true,
    releasedOrder: 10,
    shortDescription:
      "Slate-anthracite dial with dual-time champagne pointer hand and brushed stainless steel bracelet.",
    description:
      "Tailored for frequent travellers between time zones. A subtle champagne-gold 24-hour pointer hand tracks a second time zone against a refined slate-anthracite dial.",
    images: ["/images/watch-6.jpg", "/images/hero-watch.jpg"],
    specs: {
      caseDiameter: "40 mm",
      caseMaterial: "316L Stainless Steel",
      movement: "Dual-Time GMT (Showcase Spec)",
      crystal: "Sapphire-Coated Flat Crystal",
      waterResistance: "100 m (10 ATM)",
      strapOrBracelet: "Brushed Steel H-Link Bracelet",
      dialFinish: "Slate Anthracite Sunburst",
    },
  },
  {
    id: "tbf-demo-07",
    slug: "heritage-chronograph-espresso-40",
    sku: "TBF-DEMO-007",
    name: "Heritage Chronograph 40mm — Charcoal & Walnut",
    brandLine: "Curated Showcase Line",
    category: "classic",
    collections: ["mens", "classic"],
    style: "Chronograph",
    priceAed: 1090,
    availabilityLabel: "Showcase Preview — Confirm Store Stock",
    isDemo: true,
    isBestSeller: false,
    isNewArrival: false,
    releasedOrder: 4,
    shortDescription:
      "Three-register matte charcoal chronograph dial paired with dark espresso stitched calfskin.",
    description:
      "Balanced tri-compax subdials and crisp steel pump pushers give this showcase chronograph timeless sporting character without sacrificing dress versatility.",
    images: ["/images/col-mens.jpg", "/images/watch-4.jpg"],
    specs: {
      caseDiameter: "40 mm",
      caseMaterial: "Brushed 316L Stainless Steel",
      movement: "Chronograph Quartz / Mecha-Quartz (Showcase Spec)",
      crystal: "Domed Crystal",
      waterResistance: "50 m (5 ATM)",
      strapOrBracelet: "Espresso Calfskin Leather, 20 mm",
      dialFinish: "Matte Charcoal Tri-Compax",
    },
  },
  {
    id: "tbf-demo-08",
    slug: "atelier-silver-dress-38",
    sku: "TBF-DEMO-008",
    name: "Atelier Silver 38mm — Black Alligator-Grain",
    brandLine: "Curated Showcase Line",
    category: "everyday",
    collections: ["classic", "everyday", "womens"],
    style: "Minimalist",
    priceAed: 650,
    availabilityLabel: "Showcase Preview — Confirm Store Stock",
    isDemo: true,
    isBestSeller: false,
    isNewArrival: false,
    releasedOrder: 3,
    shortDescription:
      "Ultra-versatile 38mm silver dial timepiece with slim gold hands and classic black leather strap.",
    description:
      "An understated unisex daily companion. At 38mm, the Atelier Silver sits effortlessly beneath a cuff or alongside casual weekend tailoring.",
    images: ["/images/col-classic.jpg", "/images/watch-1.jpg"],
    specs: {
      caseDiameter: "38 mm",
      caseMaterial: "Polished Stainless Steel",
      movement: "Slim Quartz (Showcase Spec)",
      crystal: "Mineral Crystal",
      waterResistance: "30 m (3 ATM)",
      strapOrBracelet: "Black Embossed Calfskin, 20 mm",
      dialFinish: "Silver Sunburst",
    },
  },
];

export const WHY_PILLARS = [
  {
    number: "01",
    title: "Curated Watch Collections",
    description:
      "Each timepiece is selected for balanced proportions, clean dial craftsmanship, and lasting everyday wearability.",
  },
  {
    number: "02",
    title: "Affordable Style",
    description:
      "Refined aesthetics and dependable finishing presented at accessible AED price points without unnecessary markups.",
  },
  {
    number: "03",
    title: "Personal Shopping Assistance",
    description:
      "Direct one-on-one guidance via WhatsApp or in-store consultation to help you match dial size, strap, and budget.",
  },
  {
    number: "04",
    title: "Dubai Store Experience",
    description:
      "Visit us in person at Al Hudaiba Mall, Al Mina Street, Dubai to inspect pieces up close before making your find.",
  },
] as const;

export const SOCIAL_GALLERY = [
  {
    id: "ig-1",
    image: "/images/hero-watch.jpg",
    caption: "Obsidian dial & champagne indices — Editorial Studio",
    tag: "Modern Line",
  },
  {
    id: "ig-2",
    image: "/images/col-womens.jpg",
    caption: "Warm travertine tones & slim champagne link silhouettes",
    tag: "Women's Edit",
  },
  {
    id: "ig-3",
    image: "/images/col-mens.jpg",
    caption: "Tri-register chronograph detail on dark espresso leather",
    tag: "Chronograph",
  },
  {
    id: "ig-4",
    image: "/images/promo-atelier.jpg",
    caption: "Two-watch travel pairing with pebbled leather roll",
    tag: "Smart Finds",
  },
  {
    id: "ig-5",
    image: "/images/col-classic.jpg",
    caption: "Silver sunburst dress watch on warm limestone",
    tag: "Classic Edit",
  },
  {
    id: "ig-6",
    image: "/images/story-dubai.jpg",
    caption: "Curated watch presentation inspiration — Dubai, UAE",
    tag: "Dubai Salon",
  },
] as const;

