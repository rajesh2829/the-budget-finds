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
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo tone="light" />
            <p className="text-sm text-[#929292] leading-relaxed max-w-sm">
              {BUSINESS_INFO.tagline} A Dubai watch retail destination curated
              for discerning style at accessible AED price points.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with The Budget Finds on WhatsApp"
                className="h-10 px-4 border border-[#282828] text-[11px] uppercase tracking-[0.18em] text-[#F7F5F0] inline-flex items-center gap-2 hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#C6A66B]" />
                WhatsApp
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow The Budget Finds on Instagram"
                className="h-10 px-4 border border-[#282828] text-[11px] uppercase tracking-[0.18em] text-[#F7F5F0] inline-flex items-center gap-2 hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#C6A66B]" />
                Instagram
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.26em] text-[#C6A66B] font-medium">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFCAC0]">
              <li>
                <Link href="/shop" className="hover:text-[#C6A66B] transition-colors">
                  Shop All Watches
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=mens"
                  className="hover:text-[#C6A66B] transition-colors"
                >
                  Men&apos;s Watches
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=womens"
                  className="hover:text-[#C6A66B] transition-colors"
                >
                  Women&apos;s Watches
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=classic"
                  className="hover:text-[#C6A66B] transition-colors"
                >
                  Classic Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=modern"
                  className="hover:text-[#C6A66B] transition-colors"
                >
                  Modern Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=everyday"
                  className="hover:text-[#C6A66B] transition-colors"
                >
                  Everyday Essentials
                </Link>
              </li>
            </ul>
          </div>

          {/* Maison / Company Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.26em] text-[#C6A66B] font-medium">
              Information &amp; Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFCAC0]">
              <li>
                <Link href="/about" className="hover:text-[#C6A66B] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C6A66B] transition-colors">
                  Contact &amp; Concierge
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-[#C6A66B] transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-[#C6A66B] transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-[#C6A66B] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#C6A66B] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/return-policy"
                  className="hover:text-[#C6A66B] transition-colors"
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
                  className="hover:text-[#C6A66B] transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#C6A66B] border-b border-[#C6A66B]/50 pb-0.5 hover:border-[#C6A66B] transition-colors pt-1"
              >
                Google Maps Directions
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Showcase Note */}
        <div className="mt-14 pt-8 border-t border-[#242424] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#929292]">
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

