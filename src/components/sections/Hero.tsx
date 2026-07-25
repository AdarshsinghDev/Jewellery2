"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

/*
  LAYOUT ARCHITECTURE:
  ─────────────────────────────────────────────────────────────
  Full viewport height. Two completely separate zones.

  LEFT  (5/12) → Pure ivory background. All typography lives HERE.
                 No image bleed into this zone.
                 Three vertical anchors: top label, center text block, bottom scroll.

  RIGHT (7/12) → Pure image. No text. No overlay. No gradient.
                 Image fills the container completely.
                 Subtle parallax on scroll.

  The vertical rule between them is the only design element crossing both zones.
  This is how Cartier, Boucheron, and Celine structure editorial hero sections.
  ─────────────────────────────────────────────────────────────
*/

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
    layoutEffect: false,
  });

  const imgY    = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imgScale= useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const leftOp  = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const leftY   = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);

  return (
    <section
      ref={ref}
      aria-label="Indo Nordic — Atelier Collection 2026"
      style={{
        position: "relative",
        width: "100%",
        height: "100svh",
        minHeight: "700px",
        maxHeight: "1080px",
        display: "flex",
        overflow: "hidden",
        background: "#FBF9F6",
      }}
    >

      {/* ═══════════════════════════════════════════
          LEFT ZONE — 5 cols — pure ivory, no image
          ═══════════════════════════════════════════ */}
      <motion.div
        style={{
          position: "relative",
          width: "41.666%",           /* 5/12 */
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "0 clamp(2rem, 4vw, 4.5rem) 0 clamp(1.5rem, 3.5vw, 4rem)",
          paddingTop: "clamp(5rem, 9vw, 7rem)",
          paddingBottom: "clamp(2.5rem, 4vw, 3.5rem)",
          background: "#FBF9F6",
          zIndex: 2,
          opacity: leftOp,
          y: leftY,
        }}
        className="hidden md:flex"
      >

        {/* ── TOP: Eyebrow tag ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, delay: 1.0, ease }}
          style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}
        >
          <span style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.575rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#9E8E7A",
            fontWeight: 400,
          }}>
            01 — Atelier Collection 2026
          </span>
        </motion.div>

        {/* ── CENTER: The entire text composition ── */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 0 }}>

          {/* Gold rule + brand mark */}
          <motion.div
            style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "clamp(1.5rem, 2.5vw, 2rem)" }}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease }}
          >
            <span style={{
              display: "block",
              width: "32px", height: "1px",
              background: "#B09060",
              flexShrink: 0,
            }} />
            <span style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.575rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#9E8E7A",
              fontWeight: 400,
            }}>
              Indo Nordic
            </span>
          </motion.div>

          {/* Headline Line 1: "Worn in" */}
          <div style={{ overflow: "hidden", lineHeight: 0 }}>
            <motion.h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3.5rem, 5.8vw, 6.5rem)",
                fontWeight: 300,
                lineHeight: 1.0,
                letterSpacing: "-0.03em",
                color: "#1A1A1A",
                display: "block",
                margin: 0,
                paddingBottom: "0.08em",
              }}
              initial={{ y: "108%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.1, delay: 0.52, ease }}
            >
              Worn in
            </motion.h1>
          </div>

          {/* Headline Line 2: "silence." */}
          <div style={{ overflow: "hidden", lineHeight: 0, marginBottom: "clamp(1.75rem, 2.8vw, 2.5rem)" }}>
            <motion.h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3.5rem, 5.8vw, 6.5rem)",
                fontWeight: 400,
                fontStyle: "italic",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "#B09060",
                display: "block",
                margin: 0,
                paddingBottom: "0.05em",
              }}
              initial={{ y: "108%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.1, delay: 0.66, ease }}
            >
              silence.
            </motion.h1>
          </div>

          {/* Subtext */}
          <motion.p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.775rem",
              fontWeight: 300,
              lineHeight: 1.85,
              color: "#6B6058",
              letterSpacing: "0.025em",
              maxWidth: "28rem",
              marginBottom: "clamp(2rem, 3vw, 2.75rem)",
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease }}
          >
            Each piece handcrafted in our Paris atelier.
            18K gold. Conflict-free stones. Yours forever.
          </motion.p>

          {/* CTA — "EXPLORE ATELIER ────→" */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.05, ease }}
          >
            <Link
              href="#collections"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.875rem", textDecoration: "none" }}
              className="group"
              aria-label="Explore Atelier Collection"
            >
              <span style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.575rem",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "#1A1A1A",
                fontWeight: 500,
                transition: "color 0.3s ease",
              }}>
                Explore Atelier
              </span>
              {/* Animated arrow + line */}
              <span
                style={{ display: "inline-flex", alignItems: "center", gap: 0, overflow: "hidden" }}
                className="group"
              >
                <motion.span
                  style={{
                    display: "block",
                    height: "1px",
                    background: "#1A1A1A",
                    transformOrigin: "left",
                  }}
                  initial={{ width: "1.5rem" }}
                  whileHover={{ width: "2.75rem" }}
                  transition={{ duration: 0.4, ease }}
                  className="group-hover:w-11"
                />
                <motion.span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.65rem",
                    color: "#1A1A1A",
                    lineHeight: 1,
                    marginLeft: "0.2rem",
                  }}
                  initial={{ x: 0 }}
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.3, ease }}
                >
                  →
                </motion.span>
              </span>
            </Link>
          </motion.div>

        </div>

        {/* ── BOTTOM: Scroll indicator ── */}
        <motion.div
          style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.5rem" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 1 }}
          aria-hidden
        >
          <motion.div
            style={{ width: "1px", background: "#B09060", opacity: 0.55 }}
            initial={{ height: 0 }}
            animate={{ height: 48 }}
            transition={{ delay: 1.9, duration: 1.4, ease }}
          />
          <span style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.5rem",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#9E8E7A",
            writingMode: "vertical-lr",
            marginTop: "0.25rem",
          }}>
            Scroll
          </span>
        </motion.div>

      </motion.div>

      {/* ── Vertical Rule ── */}
      <motion.div
        aria-hidden
        className="hidden md:block"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: "41.666%",
          width: "1px",
          background: "rgba(212,196,170,0.4)",
          zIndex: 3,
          transformOrigin: "top",
        }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 2.2, delay: 0.1, ease }}
      />

      {/* ═══════════════════════════════════════════
          RIGHT ZONE — 7 cols — pure image, no text
          ═══════════════════════════════════════════ */}
      <div
        style={{
          flex: 1,
          position: "relative",
          overflow: "hidden",
        }}
        /* Also covers full width on mobile */
        className="absolute inset-0 md:static"
      >
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            y: imgY,
            scale: imgScale,
            transformOrigin: "center center",
          }}
        >
          <Image
            src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=2000&auto=format"
            alt="Indo Nordic — fine gold bracelet, campaign image"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 58vw"
            className="object-cover"
            style={{ objectPosition: "center 35%" }}
          />
        </motion.div>

        {/* Mobile-only: bottom dark scrim so text is readable */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background: "linear-gradient(to top, rgba(26,20,14,0.82) 0%, rgba(26,20,14,0.28) 45%, transparent 72%)",
          }}
          aria-hidden
        />

        {/* Edition tag — bottom right, desktop only */}
        <motion.div
          className="hidden md:flex"
          style={{
            position: "absolute",
            bottom: "clamp(1.5rem, 3vw, 2.5rem)",
            right: "clamp(1.5rem, 3vw, 2.5rem)",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: "0.35rem",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          aria-hidden
        >
          <span style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.5rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(248,244,239,0.45)",
          }}>
            01 / 04
          </span>
        </motion.div>
      </div>

      {/* ═══════════════════════════════════════════
          MOBILE layout — text over image, bottom
          ═══════════════════════════════════════════ */}
      <motion.div
        className="md:hidden"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          padding: "0 clamp(1.5rem, 5vw, 2.5rem) clamp(2.5rem, 6vw, 3.5rem)",
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35, ease }}
      >
        {/* Eyebrow */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "1.1rem" }}>
          <span style={{ display: "block", width: "24px", height: "1px", background: "#B09060" }} aria-hidden />
          <span style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.52rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(248,244,239,0.55)",
          }}>
            Indo Nordic · SS 2026
          </span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(3rem, 12vw, 5rem)",
          fontWeight: 300,
          lineHeight: 0.95,
          letterSpacing: "-0.03em",
          color: "#FBF9F6",
          marginBottom: "1.25rem",
        }}>
          Worn in<br />
          <em style={{ fontStyle: "italic", color: "#C8A878" }}>silence.</em>
        </h1>

        {/* Subtext */}
        <p style={{
          fontFamily: "var(--font-sans)",
          fontSize: "0.72rem",
          fontWeight: 300,
          lineHeight: 1.8,
          color: "rgba(248,244,239,0.58)",
          letterSpacing: "0.02em",
          marginBottom: "1.75rem",
        }}>
          Handcrafted in Paris. 18K gold. Conflict-free stones.
        </p>

        {/* Mobile CTA */}
        <Link
          href="#collections"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.75rem",
            padding: "0.75rem 1.75rem",
            border: "1px solid rgba(248,244,239,0.4)",
            fontFamily: "var(--font-sans)",
            fontSize: "0.55rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#FBF9F6",
            textDecoration: "none",
          }}
        >
          Explore
          <svg width="12" height="7" viewBox="0 0 12 7" fill="none" aria-hidden>
            <path d="M0 3.5h10M7.5 1l3 2.5-3 2.5" stroke="currentColor" strokeWidth="0.75" />
          </svg>
        </Link>
      </motion.div>

    </section>
  );
}
