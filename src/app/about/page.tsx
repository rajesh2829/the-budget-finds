import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";
import { WHY_PILLARS } from "@/data/catalogue";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about The Budget Finds in Dubai — affordable watches, premium style, and smart watch shopping at Al Hudaiba Mall.",
};

export default function AboutPage() {
  const conciergeHref = buildWhatsAppUrl(
    "Hello The Budget Finds Dubai, I would like to learn more about your current watch collections at Al Hudaiba Mall."
  );

  return (
    <div className="bg-[#F7F5F0]">
      {/* Dark Editorial Banner */}
      <section className="bg-[#101010] text-[#F7F5F0] py-12 sm:py-20 lg:py-24 border-b border-[#242424]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C6A66B]">
              About The Budget Finds
            </p>
            <h1 className="mt-3 font-serif text-3xl sm:text-5xl lg:text-6xl text-white leading-[1.08]">
              A BETTER WAY TO FIND YOUR TIMEPIECE.
            </h1>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#CFCAC0] leading-relaxed font-light">
              {BUSINESS_INFO.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Main Story Split */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E4DFD5] bg-white">
              <Image
                src="/images/story-dubai.jpg"
                alt="Minimalist travertine watch boutique presentation concept"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-[11px] text-[#666666]">
              Editorial Boutique Concept · Showroom located at{" "}
              {BUSINESS_INFO.fullAddress}.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#856834] font-medium">
              Our Perspective
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#101010]">
              Considered Style Without Compromise
            </h2>
            <p className="text-[15px] sm:text-base text-[#4A4A4A] leading-relaxed">
              The Budget Finds is a watch retail store based in Dubai, United
              Arab Emirates, built around a straightforward principle: choosing
              a well-proportioned, stylish wristwatch should feel rewarding,
              transparent, and accessible.
            </p>
            <p className="text-[15px] sm:text-base text-[#4A4A4A] leading-relaxed">
              From classic leather-strap dress silhouettes to contemporary
              brushed-steel designs, we focus on watches that complement daily
              wardrobes and formal occasions alike. Every visitor can explore
              options calmly—either in person at Al Hudaiba Mall or through
              direct WhatsApp guidance.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-3.5">
              <Link
                href="/shop"
                className="w-full sm:w-auto min-h-[48px] px-7 bg-[#101010] text-[#F7F5F0] text-[11px] uppercase tracking-[0.22em] font-medium inline-flex items-center justify-center gap-2 hover:bg-[#1C1C1C]"
              >
                Explore Showcase
                <ArrowRight className="h-4 w-4 text-[#C6A66B]" />
              </Link>
              <a
                href={conciergeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] px-7 border border-[#101010] text-[#101010] text-[11px] uppercase tracking-[0.22em] font-medium inline-flex items-center justify-center gap-2 hover:bg-white"
              >
                <MessageCircle className="h-4 w-4 text-[#C6A66B]" />
                Message Store
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="py-12 sm:py-20 lg:py-24 bg-white border-y border-[#E4DFD5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-xl mb-8 sm:mb-12">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#856834]">
              What Guides Us
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#101010]">
              The Dubai Store Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {WHY_PILLARS.map((item) => (
              <div
                key={item.number}
                className="p-5 sm:p-7 bg-[#F7F5F0] border border-[#E4DFD5] flex flex-col justify-between gap-5 sm:gap-6"
              >
                <span className="font-serif text-2xl text-[#C6A66B]">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-serif text-2xl text-[#101010]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#5C5C5C] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Store Location Strip */}
      <section className="py-12 sm:py-16 bg-[#101010] text-[#F7F5F0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-8">
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#C6A66B]">
              Visit Us in Dubai
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-white flex items-start sm:items-center gap-3">
              <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-[#C6A66B] shrink-0 mt-1 sm:mt-0" />
              <span>{BUSINESS_INFO.addressLine1}</span>
            </h2>
            <p className="text-sm text-[#A3A3A3]">
              {BUSINESS_INFO.addressLine2} · {BUSINESS_INFO.phoneDisplay}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[46px] px-7 bg-[#C6A66B] text-[#101010] text-[10px] uppercase tracking-[0.22em] font-semibold inline-flex items-center justify-center hover:bg-[#d5b77e]"
            >
              Get Directions
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto min-h-[46px] px-7 border border-white/25 text-[#F7F5F0] text-[10px] uppercase tracking-[0.22em] inline-flex items-center justify-center hover:border-[#C6A66B]"
            >
              Contact Details
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
