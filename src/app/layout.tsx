import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StoreDrawers } from "@/components/StoreDrawers";
import { QuickViewModal } from "@/components/QuickViewModal";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#101010",
};

export const metadata: Metadata = {
  title: {
    default: "THE BUDGET FINDS | Curated Watches in Dubai, UAE",
    template: "%s | THE BUDGET FINDS Dubai",
  },
  description:
    "Affordable watches. Premium style. Smart shopping. Discover curated men's, women's, classic, and modern timepieces at The Budget Finds in Al Hudaiba Mall, Dubai, UAE.",
  keywords: [
    "The Budget Finds",
    "Dubai watches",
    "Al Hudaiba Mall watch store",
    "affordable watches Dubai",
    "men's watches UAE",
    "women's watches Dubai",
  ],
  openGraph: {
    title: "THE BUDGET FINDS | Timeless Style. Smarter Finds.",
    description:
      "Affordable watches. Premium style. Smart shopping. Visit our Dubai showroom at Al Hudaiba Mall, Al Mina Street.",
    type: "website",
    locale: "en_AE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-[#F7F5F0] text-[#101010]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#101010] focus:text-[#F7F5F0] focus:border focus:border-[#C6A66B] focus:px-4 focus:py-2.5 focus:text-xs focus:uppercase focus:tracking-[0.2em]"
        >
          Skip to main content
        </a>
        <StoreProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <StoreDrawers />
          <QuickViewModal />
        </StoreProvider>
      </body>
    </html>
  );
}
