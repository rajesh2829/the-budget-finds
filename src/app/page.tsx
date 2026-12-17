import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Watch,
} from "lucide-react";
import { InstagramIcon } from "@/components/Icons";
import {
  FEATURED_COLLECTIONS,
  SOCIAL_GALLERY,
  WHY_PILLARS,
} from "@/data/catalogue";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";
import { Reveal } from "@/components/Reveal";
import { BestSellersSection } from "@/components/home/BestSellersSection";
import { NewArrivalsSection } from "@/components/home/NewArrivalsSection";

export default function HomePage() {
  const conciergeWhatsapp = buildWhatsAppUrl(
    "Hello The Budget Finds Dubai, I would like personal assistance choosing a watch and checking current store availability."
  );

  const brandCheckWhatsapp = buildWhatsAppUrl(
    "Hello The Budget Finds Dubai, could you share the brands and models currently available at your Al Hudaiba Mall showroom?"
  );

  return (
    <div className="flex flex-col">
      {/* C. HERO SECTION */}
      <section className="relative min-h-[calc(100svh-6rem)] sm:min-h-[640px] lg:min-h-[86vh] bg-[#101010] text-[#F7F5F0] flex items-center overflow-hidden">
        {/* Background Cinematic Photograph */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-watch.jpg"
            alt="Minimalist stainless steel wristwatch with obsidian dial and champagne-gold hands on dark slate"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[65%_center] sm:object-center lg:object-right animate-hero-image"
          />
          {/* Refined dark editorial gradient scrim for sharp legibility across mobile & desktop */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/78 to-[#101010]/45 lg:bg-gradient-to-r lg:from-[#101010] lg:via-[#101010]/85 lg:to-[#101010]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/85 via-transparent to-[#101010]/35" />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-20 lg:py-28">
          <div className="max-w-2xl">
            <div className="animate-hero-up inline-flex items-center gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.24em] sm:tracking-[0.3em] text-[#C6A66B] font-medium mb-4 sm:mb-6">
              <span className="h-[1px] w-6 sm:w-8 bg-[#C6A66B]" aria-hidden="true" />
              Al Hudaiba Mall · Dubai, UAE
            </div>

            <h1 className="animate-hero-up-delay-1 font-serif text-[34px] min-[375px]:text-[40px] sm:text-6xl lg:text-[68px] leading-[1.04] tracking-[0.02em] font-normal text-[#FFFFFF]">
              TIMELESS STYLE.
              <br />
              <span className="text-[#F7F5F0]">SMARTER FINDS.</span>
            </h1>

            <p className="animate-hero-up-delay-2 mt-4 sm:mt-6 text-[15px] sm:text-lg text-[#D8D3C9] leading-relaxed max-w-xl font-light">
              Discover watches that elevate your everyday style without
              stretching your budget.
            </p>

            <div className="animate-hero-up-delay-2 mt-7 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5">
              <Link
                href="/shop"
                className="min-h-[48px] px-7 sm:px-8 bg-[#C6A66B] text-[#101010] text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.24em] font-semibold inline-flex items-center justify-center gap-3 hover:bg-[#d5b77e] transition-all duration-300"
              >
                EXPLORE COLLECTION
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="min-h-[48px] px-7 sm:px-8 border border-white/35 bg-[#101010]/50 backdrop-blur-sm text-[#F7F5F0] text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.24em] font-medium inline-flex items-center justify-center hover:border-[#C6A66B] hover:text-[#C6A66B] transition-all duration-300"
              >
                DISCOVER OUR STORY
              </Link>
            </div>

            {/* Subtle Dubai Positioning Micro-Strip */}
            <div className="mt-9 sm:mt-12 pt-6 sm:pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 max-w-xl text-xs">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                  Positioning
                </p>
                <p className="mt-1 text-[#F7F5F0]">Affordable Luxury</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                  Showroom
                </p>
                <p className="mt-1 text-[#F7F5F0]">Al Hudaiba Mall, Dubai</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                  Direct Concierge
                </p>
                <a
                  href={BUSINESS_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 min-h-[36px] inline-flex items-center text-[#C6A66B] hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. FEATURED COLLECTIONS */}
      <section className="py-14 sm:py-20 lg:py-28 bg-white border-b border-[#E4DFD5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#856834] font-medium">
                  Curated Categories
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl text-[#101010]">
                  Featured Collections
                </h2>
              </div>
              <p className="text-sm text-[#5C5C5C] max-w-md leading-relaxed">
                Five distinct horological edits designed around wrist proportion,
                versatility, and considered value.
              </p>
            </div>
          </Reveal>

          {/* Top 2 Large Editorial Collections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {FEATURED_COLLECTIONS.slice(0, 2).map((col, idx) => (
              <Reveal key={col.slug} delayMs={idx * 70}>
                <Link
                  href={col.href}
                  className="group relative block aspect-[4/3] sm:aspect-[16/11] overflow-hidden bg-[#101010] border border-[#E4DFD5]"
                >
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/92 via-[#101010]/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-9 flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6A66B]">
                        {col.subtitle}
                      </p>
                      <h3 className="mt-1 sm:mt-1.5 font-serif text-2xl sm:text-3xl text-[#FFFFFF]">
                        {col.title}
                      </h3>
                      <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#D8D3C9] max-w-sm line-clamp-2">
                        {col.description}
                      </p>
                    </div>
                    <span className="h-11 w-11 shrink-0 border border-white/30 text-[#F7F5F0] flex items-center justify-center group-hover:bg-[#C6A66B] group-hover:border-[#C6A66B] group-hover:text-[#101010] transition-colors">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Bottom 3 Classic / Modern / Everyday Collections */}
          <div className="mt-4 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {FEATURED_COLLECTIONS.slice(2).map((col, idx) => (
              <Reveal
                key={col.slug}
                delayMs={idx * 70}
                className={idx === 2 ? "sm:col-span-2 md:col-span-1" : ""}
              >
                <Link
                  href={col.href}
                  className={`group relative block overflow-hidden bg-[#101010] border border-[#E4DFD5] ${
                    idx === 2
                      ? "aspect-[4/3] sm:aspect-[16/9] md:aspect-[4/4.6]"
                      : "aspect-[4/3] md:aspect-[4/4.6]"
                  }`}
                >
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 767px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/92 via-[#101010]/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6A66B]">
                      {col.subtitle}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <h3 className="font-serif text-xl lg:text-2xl text-[#FFFFFF]">
                        {col.title}
                      </h3>
                      <ArrowRight className="h-4 w-4 text-[#C6A66B] shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                    <p className="mt-1.5 sm:mt-2 text-xs text-[#D8D3C9] leading-relaxed line-clamp-2">
                      {col.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* E. BEST SELLERS */}
      <BestSellersSection />

      {/* F. NEW ARRIVALS */}
      <NewArrivalsSection />

      {/* G. BRAND COLLECTIONS (Verified Honest Independent Retailer Presentation) */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#101010] text-[#F7F5F0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5 space-y-4 sm:space-y-5">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#C6A66B] font-medium">
                  Independent Dubai Selection
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
                  Brand Collections &amp; In-Store Stock
                </h2>
                <p className="text-sm text-[#CFCAC0] leading-relaxed">
                  The Budget Finds curates sought-after everyday, dress, and
                  sport watches across rotating showroom arrivals. We publish
                  specific brand labels only once verified on our Al Hudaiba
                  Mall shelves—without claiming authorized dealership status.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
                  <a
                    href={brandCheckWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[44px] px-6 bg-[#C6A66B] text-[#101010] text-[10px] uppercase tracking-[0.22em] font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#d5b77e] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    Request Current Brand List
                  </a>
                  <Link
                    href="/shop"
                    className="w-full sm:w-auto min-h-[44px] px-6 border border-[#2E2E2E] text-[#F7F5F0] text-[10px] uppercase tracking-[0.22em] inline-flex items-center justify-center hover:border-[#C6A66B] transition-colors"
                  >
                    Browse Demo Styles
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {[
                  {
                    code: "EDIT 01",
                    title: "Classic Dress Silhouettes",
                    note: "Slim profiles, sunburst dials & leather straps",
                    href: "/shop?category=classic",
                  },
                  {
                    code: "EDIT 02",
                    title: "Integrated Steel Sport",
                    note: "Brushed stainless bracelets & everyday water resistance",
                    href: "/shop?category=modern",
                  },
                  {
                    code: "EDIT 03",
                    title: "Chronographs & Dual-Time",
                    note: "Multi-register & GMT travel-ready formats",
                    href: "/shop?style=Chronograph",
                  },
                  {
                    code: "SHOWROOM",
                    title: "Live Brand Roster Pending",
                    note: "Owner-confirmed brands will appear here once supplied",
                    href: "/contact",
                  },
                ].map((card) => (
                  <Link
                    key={card.code}
                    href={card.href}
                    className="group p-5 sm:p-6 bg-[#1C1C1C] border border-[#282828] hover:border-[#C6A66B]/60 transition-colors flex flex-col justify-between gap-5 sm:gap-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.24em] text-[#C6A66B]">
                        {card.code}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#A3A3A3] group-hover:text-[#C6A66B] transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl text-white">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#A3A3A3] leading-relaxed">
                        {card.note}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* H. PROMOTIONAL BANNER */}
      <section className="relative overflow-hidden bg-[#1C1C1C] text-[#F7F5F0]">
        <div className="relative min-h-[420px] sm:min-h-[500px] lg:min-h-[540px] flex items-center">
          <Image
            src="/images/promo-atelier.jpg"
            alt="Steel sport watch and champagne-gold dress watch beside a dark leather watch roll on travertine stone"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#101010]/70 sm:bg-transparent sm:bg-gradient-to-r sm:from-[#101010]/92 sm:via-[#101010]/75 sm:to-[#101010]/30" />

          <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <Reveal>
              <div className="max-w-xl">
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#C6A66B]">
                  Smart Watch Shopping in Dubai
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-white leading-[1.08]">
                  Elevated Wristwear.
                  <br />
                  Considered Value.
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#D8D3C9] leading-relaxed">
                  Whether building a two-watch daily rotation or selecting a
                  thoughtful gift, our showroom focuses on clean design,
                  dependable wear, and transparent pricing in AED.
                </p>
                <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-3.5">
                  <Link
                    href="/shop"
                    className="w-full sm:w-auto min-h-[48px] px-7 bg-[#F7F5F0] text-[#101010] text-[10px] uppercase tracking-[0.22em] font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#C6A66B] transition-colors"
                  >
                    Shop All Timepieces
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={conciergeWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[48px] px-7 border border-[#C6A66B] bg-[#101010]/40 backdrop-blur-sm text-[#F7F5F0] text-[10px] uppercase tracking-[0.22em] font-medium inline-flex items-center justify-center gap-2 hover:bg-[#C6A66B] hover:text-[#101010] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Personal Assistance
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* I. WHY THE BUDGET FINDS? */}
      <section className="py-14 sm:py-20 lg:py-28 bg-[#F7F5F0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="max-w-2xl mb-10 sm:mb-14">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#856834] font-medium">
                The Difference
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl text-[#101010]">
                Why The Budget Finds?
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {WHY_PILLARS.map((pillar, idx) => {
              const Icon = [Watch, Sparkles, ShieldCheck, MapPin][idx] ?? Compass;
              return (
                <Reveal key={pillar.number} delayMs={idx * 60}>
                  <div className="h-full bg-white border border-[#E4DFD5] p-6 sm:p-7 flex flex-col justify-between gap-6 sm:gap-8 hover:border-[#C6A66B] transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-2xl text-[#C6A66B]">
                        {pillar.number}
                      </span>
                      <Icon className="h-5 w-5 text-[#101010]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl text-[#101010]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 sm:mt-3 text-sm text-[#5C5C5C] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* J. BRAND STORY */}
      <section
        id="brand-story"
        className="scroll-mt-28 py-14 sm:py-20 lg:py-28 bg-white border-t border-[#E4DFD5]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E4DFD5] bg-[#F7F5F0]">
                  <Image
                    src="/images/story-dubai.jpg"
                    alt="Minimalist travertine and matte steel watch showroom concept"
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-[11px] text-[#666666] tracking-wide">
                  Presentation Concept · Visit our physical store at{" "}
                  {BUSINESS_INFO.fullAddress}.
                </p>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delayMs={80}>
              <div className="space-y-5 sm:space-y-6">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#856834] font-medium">
                  Our Philosophy
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#101010] leading-[1.1]">
                  A BETTER WAY TO FIND YOUR TIMEPIECE.
                </h2>
                <p className="text-[15px] sm:text-base text-[#4A4A4A] leading-relaxed">
                  The Budget Finds was created around a clear conviction: great
                  wrist presence does not require an extravagant price tag. From
                  our retail home at Al Hudaiba Mall in Dubai, we focus on
                  wearable, thoughtfully selected watches that balance clean
                  craftsmanship with practical everyday value.
                </p>
                <p className="text-[15px] sm:text-base text-[#4A4A4A] leading-relaxed">
                  Instead of overwhelming shoppers with endless catalogues, we
                  emphasize approachable personal assistance—helping you compare
                  case sizes, dial finishes, and strap pairings in person or via
                  WhatsApp before you decide.
                </p>

                <div className="pt-4 border-t border-[#E4DFD5] flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                  <Link
                    href="/about"
                    className="min-h-[44px] px-7 bg-[#101010] text-[#F7F5F0] text-[10px] uppercase tracking-[0.22em] font-medium inline-flex items-center justify-center gap-2 hover:bg-[#1C1C1C] transition-colors"
                  >
                    Read Our Story
                    <ArrowRight className="h-3.5 w-3.5 text-[#C6A66B]" />
                  </Link>
                  <Link
                    href="/contact"
                    className="min-h-[44px] px-7 border border-[#101010] text-[#101010] text-[10px] uppercase tracking-[0.22em] font-medium inline-flex items-center justify-center gap-2 hover:bg-[#F7F5F0] transition-colors"
                  >
                    Visit Al Hudaiba Mall
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* K. INSTAGRAM / SOCIAL GALLERY */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#F7F5F0] border-t border-[#E4DFD5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#856834] font-medium">
                  Editorial Feed
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#101010]">
                  On The Wrist &amp; In Studio
                </h2>
              </div>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[40px] text-[11px] uppercase tracking-[0.22em] text-[#101010] border-b border-[#C6A66B] pb-1 hover:text-[#856834] transition-colors self-start sm:self-auto"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                Connect Instagram Feed
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {SOCIAL_GALLERY.map((post, idx) => (
              <Reveal key={post.id} delayMs={idx * 45}>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${post.tag}: ${post.caption}`}
                  className="group relative block aspect-square overflow-hidden bg-[#101010] border border-[#E4DFD5]"
                >
                  <Image
                    src={post.image}
                    alt={post.caption}
                    fill
                    sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 16vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle bottom tag visible on touch devices; full caption overlay on desktop hover */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101010]/85 via-[#101010]/35 to-transparent p-2.5 sm:p-3 md:hidden">
                    <span className="text-[9px] uppercase tracking-[0.18em] text-[#C6A66B] font-medium block truncate">
                      {post.tag}
                    </span>
                  </div>
                  <div className="hidden md:flex absolute inset-0 bg-[#101010]/75 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 p-4 flex-col justify-between">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#C6A66B]">
                      {post.tag}
                    </span>
                    <p className="text-[11px] text-[#F7F5F0] leading-snug">
                      {post.caption}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
