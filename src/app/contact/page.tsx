import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business";
import { ContactFormClient } from "@/components/contact/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact & Dubai Showroom",
  description:
    "Visit The Budget Finds at Al Hudaiba Mall, Al Mina Street, Al Hudaiba, Dubai, UAE or reach us directly on +971 50 691 0903.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F7F5F0]">
      <section className="bg-[#101010] text-[#F7F5F0] py-10 sm:py-16 lg:py-20 border-b border-[#242424]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#C6A66B]">
            Dubai Storefront &amp; Concierge
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl text-white">
            Contact The Budget Finds
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#CFCAC0] max-w-2xl leading-relaxed">
            Reach our Dubai team directly by phone or WhatsApp for stock
            confirmation, personal watch recommendations, or directions to Al
            Hudaiba Mall.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start">
          {/* Verified Store Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E4DFD5] p-5 sm:p-7 space-y-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#856834]">
                  Store Location
                </p>
                <div className="mt-3 flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#C6A66B] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-serif text-2xl text-[#101010]">
                      Al Hudaiba Mall
                    </h2>
                    <p className="mt-1 text-sm text-[#4A4A4A] leading-relaxed">
                      Al Mina Street, Al Hudaiba
                      <br />
                      Dubai, United Arab Emirates
                    </p>
                    <a
                      href={BUSINESS_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 min-h-[40px] inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#101010] border-b border-[#C6A66B] pb-0.5 hover:text-[#856834]"
                    >
                      Open Google Maps Directions
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E4DFD5] space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#C6A66B] shrink-0 mt-2.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                      Direct Telephone
                    </p>
                    <a
                      href={BUSINESS_INFO.telHref}
                      className="min-h-[44px] inline-flex items-center text-base font-medium text-[#101010] hover:text-[#856834]"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="h-5 w-5 text-[#C6A66B] shrink-0 mt-2.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                      WhatsApp Shopping Concierge
                    </p>
                    <a
                      href={BUSINESS_INFO.whatsappBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center text-base font-medium text-[#101010] hover:text-[#856834]"
                    >
                      Chat on WhatsApp ({BUSINESS_INFO.phoneDisplay})
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[#C6A66B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                      Showroom Hours
                    </p>
                    <p className="mt-1 text-sm text-[#4A4A4A]">
                      Confirmed via WhatsApp or call prior to visit.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Concierge Form */}
          <div className="lg:col-span-7 bg-white border border-[#E4DFD5] p-5 sm:p-8 lg:p-10">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#856834]">
              Personal Shopping Enquiry
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl text-[#101010]">
              Send a Store Message
            </h2>
            <p className="mt-2 mb-6 sm:mb-8 text-sm text-[#5C5C5C] leading-relaxed">
              Prepare your timepiece enquiry below and connect instantly with{" "}
              {BUSINESS_INFO.displayName} via WhatsApp.
            </p>

            <ContactFormClient />
          </div>
        </div>
      </section>
    </div>
  );
}
