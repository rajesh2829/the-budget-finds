import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/lib/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for The Budget Finds, Dubai, UAE.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F7F5F0] py-10 sm:py-16 lg:py-20 px-4">
      <div className="max-w-3xl mx-auto bg-white border border-[#E4DFD5] p-5 sm:p-8 md:p-12 space-y-6">
        <p className="text-[10px] uppercase tracking-[0.26em] text-[#856834]">
          Legal &amp; Governance
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#101010]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#4A4A4A] leading-relaxed">
          {BUSINESS_INFO.displayName} ({BUSINESS_INFO.fullAddress}) respects
          your privacy. This website stores your Shopping Bag and Wishlist
          selections locally in your browser via <code>localStorage</code> so
          your preferences persist between visits.
        </p>
        <div className="space-y-4 text-sm text-[#4A4A4A] leading-relaxed">
          <h2 className="font-serif text-2xl text-[#101010] pt-2">
            1. Information You Share Directly
          </h2>
          <p>
            When you initiate a WhatsApp enquiry or call{" "}
            {BUSINESS_INFO.phoneDisplay}, any contact details or product
            preferences you provide are used solely to respond to your watch
            enquiry or showroom visit request.
          </p>
          <h2 className="font-serif text-2xl text-[#101010] pt-2">
            2. Online Payments
          </h2>
          <p>
            No payment card details are collected or processed on this website.
            Payment integration will only be activated once confirmed with an
            authorized UAE payment provider by the store owner.
          </p>
          <h2 className="font-serif text-2xl text-[#101010] pt-2">
            3. Contact for Privacy Requests
          </h2>
          <p>
            For questions regarding your data, please reach us at{" "}
            {BUSINESS_INFO.phoneDisplay} or visit {BUSINESS_INFO.fullAddress}.
          </p>
        </div>
      </div>
    </div>
  );
}

