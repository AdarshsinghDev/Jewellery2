"use client";

import { motion } from "framer-motion";

/*
  REDESIGNED:
  Single track. Generous vertical padding. Elegant diamond separators.
  Large breathing room above and below — this should feel like a
  luxury brand's editorial strip, not a news ticker.
*/

const ITEMS = [
  "Handcrafted Fine Jewelry",
  "18K Gold",
  "Conflict-Free Stones",
  "Since 1998",
  "Made to Last Generations",
  "Free Engraving",
  "Paris Atelier",
  "100% By Hand",
  "Ethically Sourced",
  "Lifetime Guarantee",
];

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div
      style={{
        background: "var(--color-parchment)",
        borderTop: "1px solid rgba(212,196,170,0.35)",
        borderBottom: "1px solid rgba(212,196,170,0.35)",
        /* Generous vertical padding — this IS the section height */
        paddingBlock: "clamp(1.25rem, 2.5vw, 2rem)",
        overflow: "hidden",
      }}
      aria-hidden
    >
      <motion.div
        style={{ display: "flex", alignItems: "center", whiteSpace: "nowrap" }}
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            style={{ display: "inline-flex", alignItems: "center", gap: "clamp(1.5rem, 3vw, 3rem)", paddingRight: "clamp(1.5rem, 3vw, 3rem)" }}
          >
            <span style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(0.6rem, 0.9vw, 0.72rem)",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--color-stone)",
              fontWeight: 400,
            }}>
              {item}
            </span>
            <span style={{
              color: "var(--color-gold)",
              fontSize: "0.45rem",
              opacity: 0.6,
              flexShrink: 0,
            }}>
              ◇
            </span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
