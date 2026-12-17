"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Lock,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatAed } from "@/lib/business";
import {
  OrderReservationDraft,
  WhatsAppConciergeCheckout,
} from "@/lib/checkout";

export default function CartPage() {
  const {
    cartItems,
    cartCount,
    subtotalAed,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [draft, setDraft] = useState<OrderReservationDraft>({
    customerName: "",
    customerPhone: "",
    fulfillmentPreference: "in-store-pickup",
    notes: "",
  });

  const whatsappCheckoutHref = WhatsAppConciergeCheckout.buildOrderEnquiryUrl(
    cartItems,
    subtotalAed,
    draft
  );

  return (
    <div className="bg-[#F7F5F0] min-h-[75vh]">
      <section className="bg-[#101010] text-[#F7F5F0] py-10 sm:py-16 border-b border-[#242424]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#C6A66B]">
            Your Selection
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl text-white">
            Shopping Bag ({cartCount})
          </h1>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-14 lg:py-16">
        {cartItems.length === 0 ? (
          <div className="bg-white border border-[#E4DFD5] p-8 sm:p-14 lg:p-16 text-center max-w-2xl mx-auto">
            <ShoppingBag
              className="h-12 w-12 text-[#C6A66B] mx-auto mb-5"
              strokeWidth={1.2}
            />
            <h2 className="font-serif text-2xl sm:text-3xl text-[#101010]">
              Your Shopping Bag Is Empty
            </h2>
            <p className="mt-3 text-sm text-[#5C5C5C] leading-relaxed">
              Add showcase timepieces to prepare a store enquiry or explore our
              collections to compare styles.
            </p>
            <Link
              href="/shop"
              className="mt-7 min-h-[48px] px-8 bg-[#101010] text-[#F7F5F0] text-[11px] uppercase tracking-[0.22em] font-medium inline-flex items-center justify-center gap-2 hover:bg-[#1C1C1C]"
            >
              Browse Timepieces
              <ArrowRight className="h-4 w-4 text-[#C6A66B]" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Cart Line Items */}
            <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
              <div className="flex items-center justify-between pb-2">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#666666]">
                  Selected Showcase Timepieces
                </span>
                <button
                  type="button"
                  onClick={clearCart}
                  className="min-h-[36px] px-1 text-[11px] uppercase tracking-[0.18em] text-[#666666] hover:text-[#101010] cursor-pointer"
                >
                  Clear Bag
                </button>
              </div>

              {cartItems.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="bg-white border border-[#E4DFD5] p-3.5 sm:p-6 flex flex-row gap-3.5 sm:gap-5"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative w-22 h-28 sm:w-28 sm:h-36 bg-[#F7F5F0] shrink-0 overflow-hidden"
                  >
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="(max-width: 639px) 88px, 120px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between gap-3 sm:gap-4 min-w-0">
                    <div className="flex items-start justify-between gap-2 sm:gap-4">
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#666666] truncate">
                          {product.sku} · {product.specs.caseDiameter} · Demo
                        </p>
                        <Link href={`/products/${product.slug}`}>
                          <h2 className="mt-1 font-serif text-lg sm:text-2xl text-[#101010] hover:text-[#856834] leading-snug line-clamp-2">
                            {product.name}
                          </h2>
                        </Link>
                        <p className="hidden sm:block mt-1 text-xs text-[#5C5C5C] line-clamp-2">
                          {product.shortDescription}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#666666] hover:text-[#101010] h-10 w-10 -mr-2 -mt-1.5 flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="pt-3 sm:pt-4 border-t border-[#F0ECE3] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center border border-[#E4DFD5]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="h-10 w-10 flex items-center justify-center hover:bg-[#F7F5F0] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 sm:px-4 text-xs font-medium">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="h-10 w-10 flex items-center justify-center hover:bg-[#F7F5F0] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm sm:text-base font-semibold text-[#101010] whitespace-nowrap">
                          {formatAed(product.priceAed * quantity)}
                        </span>
                        <span className="block text-[10px] text-[#666666]">
                          {formatAed(product.priceAed)} each (Showcase)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary & Future-Ready Checkout Reservation */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-white border border-[#E4DFD5] p-5 sm:p-8 space-y-5 sm:space-y-6">
              <div className="pb-4 border-b border-[#E4DFD5]">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#856834]">
                  Dubai Store Reservation
                </p>
                <h2 className="mt-1 font-serif text-2xl text-[#101010]">
                  Summary &amp; Concierge Request
                </h2>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C5C5C]">
                    Estimated Showcase Subtotal
                  </span>
                  <span className="font-semibold whitespace-nowrap">
                    {formatAed(subtotalAed)}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C5C5C]">Delivery / Collection</span>
                  <span className="text-[#101010] text-right">
                    Confirmed with Store
                  </span>
                </div>
                <div className="pt-3 border-t border-[#E4DFD5] flex justify-between items-baseline gap-4">
                  <span className="text-xs uppercase tracking-[0.2em] font-medium">
                    Estimated Total
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl text-[#101010] whitespace-nowrap">
                    {formatAed(subtotalAed)}
                  </span>
                </div>
              </div>

              {/* Optional Reservation Preferences for WhatsApp */}
              <div className="space-y-3 pt-2 border-t border-[#E4DFD5]">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                  Optional Enquiry Details
                </p>
                <input
                  type="text"
                  value={draft.customerName}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, customerName: e.target.value }))
                  }
                  placeholder="Your Name"
                  aria-label="Your Name"
                  autoComplete="name"
                  className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#E4DFD5] text-base sm:text-sm focus:outline-none focus:border-[#101010]"
                />
                <input
                  type="tel"
                  value={draft.customerPhone}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, customerPhone: e.target.value }))
                  }
                  placeholder="Contact Number (e.g. +971 ...)"
                  aria-label="Contact Number"
                  autoComplete="tel"
                  className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#E4DFD5] text-base sm:text-sm focus:outline-none focus:border-[#101010]"
                />
                <select
                  value={draft.fulfillmentPreference}
                  onChange={(e) =>
                    setDraft((d) => ({
                      ...d,
                      fulfillmentPreference: e.target.value as
                        | "in-store-pickup"
                        | "dubai-delivery-enquiry",
                    }))
                  }
                  aria-label="Fulfillment Preference"
                  className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#E4DFD5] text-base sm:text-xs focus:outline-none focus:border-[#101010]"
                >
                  <option value="in-store-pickup">
                    Al Hudaiba Mall Visit &amp; In-Store Inspection
                  </option>
                  <option value="dubai-delivery-enquiry">
                    Enquire About UAE Delivery Options
                  </option>
                </select>
              </div>

              <a
                href={whatsappCheckoutHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] bg-[#101010] text-[#F7F5F0] text-[11px] uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 hover:bg-[#1C1C1C] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#C6A66B] shrink-0" />
                Send Bag Enquiry on WhatsApp
              </a>

              {/* Future Payment Gateway Architecture Notice */}
              <div className="bg-[#F7F5F0] border border-[#E4DFD5] p-4 flex items-start gap-3">
                <Lock className="h-4 w-4 text-[#C6A66B] shrink-0 mt-0.5" />
                <div className="text-[11px] text-[#5C5C5C] leading-relaxed">
                  <p className="font-semibold text-[#101010] uppercase tracking-[0.14em] text-[10px]">
                    Payment Gateway Pending Confirmation
                  </p>
                  <p className="mt-1">
                    Checkout architecture is prepared for future UAE payment
                    provider integration. No card or payment details are
                    collected online until confirmed by the store owner.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
