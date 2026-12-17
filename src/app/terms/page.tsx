import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/lib/business";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for The Budget Finds, Dubai, UAE.",
};

export default function TermsPage() {
  return (
    <div className="bg-[#F7F5F0] py-10 sm:py-16 lg:py-20 px-4">
      <div className="max-w-3xl mx-auto bg-white border border-[#E4DFD5] p-5 sm:p-8 md:p-12 space-y-6">
        <p className="text-[10px] uppercase tracking-[0.26em] text-[#856834]">
          Legal &amp; Governance
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#101010]">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-[#4A4A4A] leading-relaxed">
          These Terms &amp; Conditions apply to your use of the{" "}
          {BUSINESS_INFO.displayName} website ({BUSINESS_INFO.fullAddress}).
        </p>
        <div className="space-y-4 text-sm text-[#4A4A4A] leading-relaxed">
          <h2 className="font-serif text-2xl text-[#101010] pt-2">
            1. Showcase &amp; Catalogue Accuracy
          </h2>
          <p>
            Items currently labelled as Demonstration Showcase previews are for
            visual and functional presentation until live store inventory,
            confirmed brand names, and final UAE Dirham (AED) prices are
            published by the store owner.
          </p>
          <h2 className="font-serif text-2xl text-[#101010] pt-2">
            2. Independent Retail Positioning
          </h2>
          <p>
            {BUSINESS_INFO.displayName} operates as an independent watch retail
            store in Dubai, UAE, and does not claim authorized dealership status
            for any brand unless explicitly stated in writing.
          </p>
          <h2 className="font-serif text-2xl text-[#101010] pt-2">
            3. Enquiries &amp; Reservations
          </h2>
          <p>
            Adding items to your Shopping Bag or submitting a WhatsApp enquiry
            does not constitute a binding purchase contract until stock, final
            price, and payment terms are confirmed directly by the store.
          </p>
        </div>
      </div>
    </div>
  );
}

