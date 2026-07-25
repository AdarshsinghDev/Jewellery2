"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FadeUp } from "@/components/ui/Reveal";

const footerLinks = {
  Collections: ["Rings", "Necklaces", "Earrings", "Bracelets", "Bridal"],
  Atelier: ["Our Story", "Craftsmanship", "Materials", "Certifications"],
  "Client Care": ["Contact", "Sizing Guide", "Delivery", "Returns", "Care"],
};

const social = ["Instagram", "Pinterest", "Weibo"];

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--color-obsidian)",
        paddingTop: "clamp(5rem,10vw,9rem)",
      }}
    >
      <div className="wrap">

        {/* Large wordmark */}
        <div className="overflow-hidden mb-16 md:mb-20">
          <motion.h2
            className="font-serif font-light"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(5rem, 14vw, 16rem)",
              lineHeight: 0.85,
              letterSpacing: "-0.04em",
              color: "rgba(248,244,239,0.06)",
            }}
            initial={{ y: "60%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Indo Nordic
          </motion.h2>
        </div>

        {/* Main footer grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-8 pb-16 md:pb-20"
          style={{ borderTop: "1px solid rgba(212,196,170,0.1)", paddingTop: "3rem" }}
        >

          {/* Brand col */}
          <div className="col-span-2 md:col-span-4">
            <FadeUp delay={0.05}>
              <Link href="/" className="inline-block" aria-label="Indo Nordic — Home">
                <Image
                  src="/IndoNordiclogoL.webp"
                  alt="Indo Nordic"
                  width={160}
                  height={48}
                  className="object-contain opacity-75"
                  style={{ height: "2.25rem", width: "auto" }}
                />
              </Link>
              <p
                className="mt-5"
                style={{
                  fontSize: "0.75rem",
                  lineHeight: 1.9,
                  color: "rgba(158,142,122,0.65)",
                  maxWidth: "28ch",
                  letterSpacing: "0.03em",
                }}
              >
                Fine jewelry made by hand in our Paris atelier. Each piece
                crafted to be worn for a lifetime and passed to the next.
              </p>
              {/* Social */}
              <div className="flex gap-5 mt-8">
                {social.map((s) => (
                  <Link
                    key={s}
                    href="#"
                    className="text-label transition-colors duration-300 hover:text-[var(--color-gold-light)]"
                    style={{ color: "rgba(158,142,122,0.5)" }}
                  >
                    {s}
                  </Link>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links], ci) => (
            <div key={heading} className="col-span-1 md:col-span-2 md:col-start-auto">
              <FadeUp delay={ci * 0.07 + 0.1}>
                <p
                  className="text-label mb-5"
                  style={{ color: "rgba(176,144,96,0.55)" }}
                >
                  {heading}
                </p>
                <ul className="flex flex-col gap-3">
                  {links.map((l) => (
                    <li key={l}>
                      <Link
                        href="#"
                        className="text-caption transition-colors duration-300 hover:text-[var(--color-ivory)]"
                        style={{ color: "rgba(158,142,122,0.6)" }}
                      >
                        {l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </FadeUp>
            </div>
          ))}

        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-6"
          style={{ borderTop: "1px solid rgba(212,196,170,0.08)" }}
        >
          <p className="text-label" style={{ color: "rgba(158,142,122,0.4)" }}>
            © {new Date().getFullYear()} Indo Nordic Fine Jewelry. All rights reserved.
          </p>
          <div className="flex items-center gap-6 flex-wrap">
            {["Privacy Policy", "Terms", "Legal"].map((l) => (
              <Link
                key={l}
                href="#"
                className="text-label hover:text-[var(--color-ivory)] transition-colors duration-300"
                style={{ color: "rgba(158,142,122,0.35)" }}
              >
                {l}
              </Link>
            ))}
          </div>
          {/* Payment icons (text-based, premium) */}
          <div className="flex items-center gap-3 flex-wrap">
            {["Visa", "MC", "Amex", "UPI"].map((p) => (
              <span
                key={p}
                className="text-label px-2 py-1"
                style={{
                  border: "1px solid rgba(212,196,170,0.15)",
                  color: "rgba(158,142,122,0.4)",
                  letterSpacing: "0.12em",
                }}
              >
                {p}
              </span>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
