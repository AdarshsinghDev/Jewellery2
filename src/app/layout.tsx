import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, DM_Sans } from "next/font/google";
import "./globals.css";

/* ─────────────────────────────────────────────────────────
   Bodoni Moda — Vogue-level display serif.
   High contrast thick/thin strokes. Perfect for luxury jewelry.
   Used by: Vogue, Harper's Bazaar, luxury fashion brands.
───────────────────────────────────────────────────────── */
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

/* ─────────────────────────────────────────────────────────
   DM Sans — clean, geometric, modern sans.
   Pairs perfectly with Bodoni. Used by luxury DTC brands.
───────────────────────────────────────────────────────── */
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Indo Nordic — Fine Jewelry",
  description:
    "Handcrafted fine jewelry. Each piece is a quiet declaration of who you are.",
  keywords: ["luxury jewelry", "fine jewelry", "gold rings", "indo nordic"],
};

export const viewport: Viewport = {
  themeColor: "#F8F4EF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bodoni.variable} ${dmSans.variable}`}>
      <body style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}>
        {/* Skip to main content — accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:text-xs focus:tracking-widest focus:uppercase focus:bg-[#F8F4EF] focus:text-[#2E2319] focus:border focus:border-[#B09060] focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
