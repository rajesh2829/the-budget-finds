import { buildWhatsAppUrl, formatAed } from "@/lib/business";
import { WatchProduct } from "@/data/catalogue";

export interface CartLineItem {
  product: WatchProduct;
  quantity: number;
}

export interface OrderReservationDraft {
  customerName: string;
  customerPhone: string;
  fulfillmentPreference: "in-store-pickup" | "dubai-delivery-enquiry";
  notes?: string;
}

/**
 * Modular checkout interface prepared for future UAE payment gateway integration
 * (e.g., Telr, Network International, Checkout.com, or Stripe UAE) once the
 * store owner confirms merchant credentials and fulfillment terms.
 * Currently no card or payment credentials are collected on the frontend.
 */
export interface CheckoutAdapter {
  readonly id: string;
  readonly isLivePaymentEnabled: boolean;
  buildOrderEnquiryUrl: (
    items: CartLineItem[],
    subtotalAed: number,
    draft?: Partial<OrderReservationDraft>
  ) => string;
}

export const WhatsAppConciergeCheckout: CheckoutAdapter = {
  id: "whatsapp-concierge",
  isLivePaymentEnabled: false,
  buildOrderEnquiryUrl(items, subtotalAed, draft) {
    const lines = items.map(
      ({ product, quantity }, idx) =>
        `${idx + 1}. ${product.name} (${product.sku}) x${quantity} — ${formatAed(
          product.priceAed * quantity
        )}`
    );

    const header =
      "Hello The Budget Finds Dubai, I would like to confirm availability and enquire about these showcase timepieces:";
    const footerLines = [
      `Estimated Showcase Subtotal: ${formatAed(subtotalAed)}`,
      draft?.fulfillmentPreference === "in-store-pickup"
        ? "Preference: Al Hudaiba Mall Store Visit / Collection"
        : "Preference: Confirm Stock & Delivery Options",
      draft?.customerName ? `Name: ${draft.customerName}` : null,
      draft?.customerPhone ? `Phone: ${draft.customerPhone}` : null,
      draft?.notes ? `Notes: ${draft.notes}` : null,
    ].filter(Boolean);

    return buildWhatsAppUrl([header, "", ...lines, "", ...footerLines].join("\n"));
  },
};

