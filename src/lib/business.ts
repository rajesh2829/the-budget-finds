export const BUSINESS_INFO = {
  brandName: "THE BUDGET FINDS",
  displayName: "The Budget Finds",
  tagline: "Affordable watches. Premium style. Smart shopping.",
  city: "Dubai, UAE",
  addressLine1: "Al Hudaiba Mall, Al Mina Street",
  addressLine2: "Al Hudaiba, Dubai, United Arab Emirates",
  fullAddress: "Al Hudaiba Mall, Al Mina Street, Al Hudaiba, Dubai, UAE",
  phoneDisplay: "+971 50 691 0903",
  phoneDigits: "971506910903",
  telHref: "tel:+971506910903",
  // Verified from +971 50 691 0903 (corrected from transposed digits)
  whatsappBaseUrl: "https://wa.me/971506910903",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Al+Hudaiba+Mall+Al+Mina+Street+Al+Hudaiba+Dubai+UAE",
  currency: "AED",
  instagramUrl: "https://www.instagram.com/thebudgetfindsuae/",
  instagramHandle: "@thebudgetfinds.dubai",
} as const;

export function formatAed(amount: number): string {
  return `AED ${new Intl.NumberFormat("en-AE", {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop All", href: "/shop" },
  { label: "Men's Watches", href: "/shop?category=mens" },
  { label: "Women's Watches", href: "/shop?category=womens" },
  { label: "Collections", href: "/shop#collections" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

