"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
    layoutEffect: false,
  });

  const imgY     = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const leftOp   = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const leftY    = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);

  return (
    <section
      ref={ref}
      aria-label="Indo Nordic — Atelier Collection 2026"
      className="relative w-full overflow-hidden"
      style={{
        height: "100svh",
        minHeight: "580px",
        maxHeight: "1080px",
        background: "#FBF9F6",
      }}
    >
      {/* ═══════════════════════════════════
          BACKGROUND IMAGE — always full bleed
          Mobile: full section
          Desktop: right 58% only (left 42% is ivory)
          ═══════════════════════════════════ */}
      <div className="absolute inset-0 md:left-[41.666%]" style={{ overflow: "hidden" }}>
        <motion.div
          className="absolute inset-0"
          style={{ y: imgY, scale: imgScale, transformOrigin: "center center" }}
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

        {/* Mobile dark scrim — bottom gradient for text readability */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(to top, rgba(26,20,14,0.88) 0%, rgba(26,20,14,0.35) 50%, transparent 75%)",
          }}
          aria-hidden
        />

        {/* Desktop edition tag */}
        <motion.div
          className="absolute hidden md:flex flex-col items-end gap-1"
          style={{
            bottom: "clamp(1.5rem, 3vw, 2.5rem)",
            right: "clamp(1.5rem, 3vw, 2.5rem)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          aria-hidden
        >
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.5rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(248,244,239,0.45)",
            }}
          >
            01 / 04
          </span>
        </motion.div>
      </div>

      {/* ═══════════════════════════════════
          DESKTOP LEFT ZONE — ivory panel
          Hidden on mobile (display:none via Tailwind)
          ═══════════════════════════════════ */}
      <motion.div
        className="absolute inset-y-0 left-0 hidden md:flex flex-col justify-between"
        style={{
          width: "41.666%",
          padding: "clamp(5rem, 9vw, 7rem) clamp(2rem, 4vw, 4.5rem) clamp(2.5rem, 4vw, 3.5rem) clamp(1.5rem, 3.5vw, 4rem)",
          background: "#FBF9F6",
          zIndex: 2,
          opacity: leftOp,
          y: leftY,
        }}
      >
        {/* TOP: Eyebrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, delay: 1.0, ease }}
        >
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.575rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#9E8E7A",
              fontWeight: 400,
            }}
          >
            01 — Atelier Collection 2026
          </span>
        </motion.div>

        {/* CENTER: Text block */}
        <div className="flex flex-col justify-center flex-1">
          {/* Brand mark */}
          <motion.div
            className="flex items-center gap-3"
            style={{ marginBottom: "clamp(1.5rem, 2.5vw, 2rem)" }}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease }}
          >
            <span
              style={{ display: "block", width: "32px", height: "1px", background: "#B09060", flexShrink: 0 }}
            />
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.575rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#9E8E7A",
                fontWeight: 400,
              }}
            >
              Indo Nordic
            </span>
          </motion.div>

          {/* Headline line 1 */}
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

          {/* Headline line 2 */}
          <div
            style={{ overflow: "hidden", lineHeight: 0, marginBottom: "clamp(1.75rem, 2.8vw, 2.5rem)" }}
          >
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

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.05, ease }}
          >
            <Link
              href="#collections"
              className="group inline-flex items-center gap-3"
              style={{ textDecoration: "none" }}
              aria-label="Explore Atelier Collection"
            >
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.575rem",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#1A1A1A",
                  fontWeight: 500,
                }}
              >
                Explore Atelier
              </span>
              <motion.span
                style={{
                  display: "block",
                  height: "1px",
                  background: "#1A1A1A",
                  width: "1.5rem",
                }}
                whileHover={{ width: "2.75rem" }}
                transition={{ duration: 0.4, ease }}
              />
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.65rem",
                  color: "#1A1A1A",
                  lineHeight: 1,
                }}
              >
                →
              </span>
            </Link>
          </motion.div>
        </div>

        {/* BOTTOM: Scroll indicator */}
        <motion.div
          className="flex flex-col items-start gap-2"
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
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.5rem",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#9E8E7A",
              writingMode: "vertical-lr",
              marginTop: "0.25rem",
            }}
          >
            Scroll
          </span>
        </motion.div>
      </motion.div>

      {/* Vertical rule — desktop only */}
      <motion.div
        aria-hidden
        className="absolute hidden md:block"
        style={{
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

      {/* ═══════════════════════════════════
          MOBILE TEXT — overlaid at bottom
          Hidden on desktop (display:none)
          ═══════════════════════════════════ */}
      <motion.div
        className="absolute inset-x-0 bottom-0 md:hidden"
        style={{
          zIndex: 10,
          padding: "0 1.5rem 2.5rem",
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35, ease }}
      >
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span
            style={{ display: "block", width: "24px", height: "1px", background: "#B09060" }}
            aria-hidden
          />
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.52rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(248,244,239,0.55)",
            }}
          >
            Indo Nordic · SS 2026
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.8rem, 11vw, 4.5rem)",
            fontWeight: 300,
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
            color: "#FBF9F6",
            marginBottom: "1rem",
          }}
        >
          Worn in
          <br />
          <em style={{ fontStyle: "italic", color: "#C8A878" }}>silence.</em>
        </h1>

        {/* Subtext */}
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.72rem",
            fontWeight: 300,
            lineHeight: 1.75,
            color: "rgba(248,244,239,0.6)",
            letterSpacing: "0.02em",
            marginBottom: "1.5rem",
          }}
        >
          Handcrafted in Paris. 18K gold. Conflict-free stones.
        </p>

        {/* CTA */}
        <Link
          href="#collections"
          className="inline-flex items-center gap-3"
          style={{
            padding: "0.7rem 1.5rem",
            border: "1px solid rgba(248,244,239,0.35)",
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
