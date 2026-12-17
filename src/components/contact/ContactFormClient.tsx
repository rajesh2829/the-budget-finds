"use client";

import React, { useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/business";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Watch Availability & Pricing");
  const [message, setMessage] = useState("");
  const [prepared, setPrepared] = useState(false);

  const formattedMessage = [
    `Hello The Budget Finds Dubai,`,
    `Topic: ${topic}`,
    name ? `Name: ${name}` : null,
    phone ? `Phone: ${phone}` : null,
    message ? `Message: ${message}` : "I would like assistance choosing a watch.",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = buildWhatsAppUrl(formattedMessage);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPrepared(true);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[10px] uppercase tracking-[0.2em] text-[#5C5C5C] mb-2"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full h-11 px-4 bg-[#F7F5F0] border border-[#E4DFD5] text-base sm:text-sm focus:outline-none focus:border-[#101010]"
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-[10px] uppercase tracking-[0.2em] text-[#5C5C5C] mb-2"
          >
            Phone / WhatsApp
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+971 50 ..."
            className="w-full h-11 px-4 bg-[#F7F5F0] border border-[#E4DFD5] text-base sm:text-sm focus:outline-none focus:border-[#101010]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block text-[10px] uppercase tracking-[0.2em] text-[#5C5C5C] mb-2"
        >
          Enquiry Subject
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full h-11 px-4 bg-[#F7F5F0] border border-[#E4DFD5] text-base sm:text-sm focus:outline-none focus:border-[#101010]"
        >
          <option value="Watch Availability & Pricing">
            Watch Availability &amp; Pricing
          </option>
          <option value="Al Hudaiba Mall Store Visit">
            Al Hudaiba Mall Store Visit
          </option>
          <option value="Personal Shopping / Gift Assistance">
            Personal Shopping / Gift Assistance
          </option>
          <option value="Delivery & Order Enquiry">
            Delivery &amp; Order Enquiry
          </option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[10px] uppercase tracking-[0.2em] text-[#5C5C5C] mb-2"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us the style, dial color, wrist size, or AED budget you have in mind..."
          className="w-full p-4 bg-[#F7F5F0] border border-[#E4DFD5] text-base sm:text-sm focus:outline-none focus:border-[#101010]"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto min-h-[48px] px-8 bg-[#101010] text-[#F7F5F0] text-[11px] uppercase tracking-[0.22em] font-medium inline-flex items-center justify-center gap-2.5 hover:bg-[#1C1C1C] transition-colors cursor-pointer"
      >
        <MessageCircle className="h-4 w-4 text-[#C6A66B]" />
        Continue on WhatsApp
      </button>

      {prepared && (
        <div className="p-4 bg-[#F7F5F0] border border-[#C6A66B]/60 flex items-start gap-3 text-xs text-[#101010]">
          <Check className="h-4 w-4 text-[#C6A66B] shrink-0 mt-0.5" />
          <div>
            Your enquiry message has been formatted for WhatsApp. If a new tab
            did not open automatically,{" "}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-medium text-[#856834]"
            >
              tap here to open WhatsApp
            </a>
            .
          </div>
        </div>
      )}
    </form>
  );
}
