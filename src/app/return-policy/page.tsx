import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/lib/business";

export const metadata: Metadata = {
  title: "Return Policy",
  description: "Return and Exchange Policy for The Budget Finds, Dubai, UAE.",
};

export default function ReturnPolicyPage() {
  return (
    <div className="bg-[#F7F5F0] py-10 sm:py-16 lg:py-20 px-4">
      <div className="max-w-3xl mx-auto bg-white border border-[#E4DFD5] p-5 sm:p-8 md:p-12 space-y-6">
        <p className="text-[10px] uppercase tracking-[0.26em] text-[#856834]">
          Store Policies
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#101010]">
          Return Policy
        </h1>
        <p className="text-sm text-[#4A4A4A] leading-relaxed">
          At {BUSINESS_INFO.displayName}, we want every customer visiting our{" "}
          {BUSINESS_INFO.addressLine1} store to feel confident in their
          timepiece selection.
        </p>
        <div className="space-y-4 text-sm text-[#4A4A4A] leading-relaxed">
          <h2 className="font-serif text-2xl text-[#101010] pt-2">
            1. Policy Confirmation Prior to Purchase
          </h2>
          <p>
            Exact return, exchange, and warranty terms (including eligibility
            windows and condition requirements) are confirmed at the time of
            purchase on your official store receipt and via our concierge at{" "}
            {BUSINESS_INFO.phoneDisplay}.
          </p>
          <h2 className="font-serif text-2xl text-[#101010] pt-2">
            2. In-Store Inspection
          </h2>
          <p>
            We encourage Dubai visitors to inspect bracelet sizing, dial finish,
            and movement operation in person at {BUSINESS_INFO.fullAddress}{" "}
            before completing purchase.
          </p>
          <h2 className="font-serif text-2xl text-[#101010] pt-2">
            3. Need Assistance?
          </h2>
          <p>
            For any post-purchase or exchange enquiry, please contact us
            directly on {BUSINESS_INFO.phoneDisplay} or via WhatsApp.
          </p>
        </div>
      </div>
    </div>
  );
}
