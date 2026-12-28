import Link from "next/link";
import {
  MapPin,
  MessageCircle,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { InstagramIcon } from "@/components/Icons";
import { BrandLogo } from "@/components/BrandLogo";
import { BUSINESS_INFO } from "@/lib/business";

export function Footer() {
  return (
    <footer className="bg-[#101010] text-[#F7F5F0] border-t border-[#242424]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-12 sm:pt-16 lg:pt-20 pb-[calc(3rem+env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo tone="light" size="footer" />
            <p className="text-sm text-[#A3A3A3] leading-relaxed max-w-sm">
              {BUSINESS_INFO.tagline} A Dubai watch retail destination curated
              for discerning style at accessible AED price points.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with The Budget Finds on WhatsApp"
                className="min-h-[44px] px-4 border border-[#282828] text-[11px] uppercase tracking-[0.18em] text-[#F7F5F0] inline-flex items-center gap-2 hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#C6A66B]" />
                WhatsApp
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow The Budget Finds on Instagram"
                className="min-h-[44px] px-4 border border-[#282828] text-[11px] uppercase tracking-[0.18em] text-[#F7F5F0] inline-flex items-center gap-2 hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#C6A66B]" />
                Instagram
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[10px] uppercase tracking-[0.26em] text-[#C6A66B] font-medium">
              Collections
            </h3>
            <ul className="space-y-0.5 text-sm text-[#CFCAC0]">
              <li>
                <Link
                  href="/shop"
                  className="py-1.5 inline-flex items-center hover:text-[#C6A66B] transition-colors"
                >
                  Shop All Watches
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=mens"
                  className="py-1.5 inline-flex items-center hover:text-[#C6A66B] transition-colors"
                >
                  Men&apos;s Watches
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=womens"
                  className="py-1.5 inline-flex items-center hover:text-[#C6A66B] transition-colors"
                >
                  Women&apos;s Watches
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=classic"
                  className="py-1.5 inline-flex items-center hover:text-[#C6A66B] transition-colors"
                >
                  Classic Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=modern"
                  className="py-1.5 inline-flex items-center hover:text-[#C6A66B] transition-colors"
                >
                  Modern Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=everyday"
                  className="py-1.5 inline-flex items-center hover:text-[#C6A66B] transition-colors"
                >
                  Everyday Essentials
                </Link>
              </li>
            </ul>
          </div>

          {/* Maison / Company Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[10px] uppercase tracking-[0.26em] text-[#C6A66B] font-medium">
              Information &amp; Policies
            </h3>
            <ul className="space-y-0.5 text-sm text-[#CFCAC0]">
              <li>
                <Link
                  href="/about"
                  className="py-1.5 inline-flex items-center hover:text-[#C6A66B] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="py-1.5 inline-flex items-center hover:text-[#C6A66B] transition-colors"
                >
                  Contact &amp; Concierge
                </Link>
              </li>
              <li>
                <Link
                  href="/wishlist"
                  className="py-1.5 inline-flex items-center hover:text-[#C6A66B] transition-colors"
                >
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link
                  href="/cart"
                  className="py-1.5 inline-flex items-center hover:text-[#C6A66B] transition-colors"
                >
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="py-1.5 inline-flex items-center hover:text-[#C6A66B] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="py-1.5 inline-flex items-center hover:text-[#C6A66B] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/return-policy"
                  className="py-1.5 inline-flex items-center hover:text-[#C6A66B] transition-colors"
                >
                  Return Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Dubai Store Location & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.26em] text-[#C6A66B] font-medium">
              Dubai Storefront
            </h3>
            <div className="space-y-3 text-sm text-[#CFCAC0]">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C6A66B] shrink-0 mt-1" />
                <p className="leading-relaxed">
                  {BUSINESS_INFO.addressLine1}
                  <br />
                  {BUSINESS_INFO.addressLine2}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#C6A66B] shrink-0" />
                <a
                  href={BUSINESS_INFO.telHref}
                  className="py-1 inline-flex items-center hover:text-[#C6A66B] transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] text-[11px] uppercase tracking-[0.2em] text-[#C6A66B] border-b border-[#C6A66B]/50 pb-0.5 hover:border-[#C6A66B] transition-colors"
              >
                Google Maps Directions
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Showcase Note */}
        <div className="mt-12 sm:mt-14 pt-6 sm:pt-8 border-t border-[#242424] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A3A3A3]">
          <p>
            © 2026 {BUSINESS_INFO.displayName}, Dubai, UAE.
            All rights reserved.
          </p>
          <p className="max-w-xl sm:text-right leading-relaxed">
            Product showcase items are demonstration previews until live
            catalogue inventory and pricing are supplied by the store owner.
          </p>
        </div>
      </div>
    </footer>
  );
}
