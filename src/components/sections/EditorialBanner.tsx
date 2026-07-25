"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/*
  DESIGN DECISION:
  ─────────────────
  Not a banner. A magazine spread.
  The text is NOT overlaid on the image — it lives BESIDE it.
  Left: editorial copy, large running number, collection name.
  Right: image crops hard at viewport right edge.
  Horizontal rule runs edge-to-edge under the headline — like a newspaper.
  Background stays ivory — this is a light section, not dark.
*/

const ease = [0.16, 1, 0.3, 1] as const;

export default function EditorialBanner() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
    layoutEffect: false,
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{
        paddingBlock: "clamp(4rem,8vw,8rem)",
        background: "var(--color-parchment)",
        position: "relative",
      }}
      aria-label="The Lumière Edit"
    >
      <div className="wrap">

        {/* Top rule + label */}
        <motion.div
          className="flex items-center gap-4 mb-10 md:mb-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
        >
          <div style={{ flex: 1, height: "1px", background: "var(--color-sand)", opacity: 0.7 }} />
          <span className="text-label" style={{ color: "var(--color-stone)", flexShrink: 0 }}>
            The Lumière Edit — 2025
          </span>
          <div style={{ flex: 1, height: "1px", background: "var(--color-sand)", opacity: 0.7 }} />
        </motion.div>

        {/* Two-column — text left, image right. NO overlay on image */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-end">

          {/* Left: typography */}
          <div className="md:pr-16 pb-8 md:pb-0">

            {/* Oversized collection number */}
            <motion.div
              className="overflow-hidden"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
            >
              <span
                aria-hidden
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(6rem,14vw,16rem)",
                  fontWeight: 300,
                  lineHeight: 0.8,
                  letterSpacing: "-0.06em",
                  color: "var(--color-champagne)",
                  display: "block",
                  userSelect: "none",
                }}
              >
                II
              </span>
            </motion.div>

            {/* Headline */}
            <div style={{ overflow: "hidden", marginTop: "clamp(1rem,2vw,2rem)" }}>
              <motion.h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.4rem,4.5vw,5rem)",
                  fontWeight: 300,
                  lineHeight: 0.94,
                  letterSpacing: "-0.025em",
                  color: "var(--color-chocolate)",
                }}
                initial={{ y: "108%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.0, delay: 0.15, ease }}
              >
                Light finds<br />
                <em style={{ color: "var(--color-gold)" }}>everything.</em>
              </motion.h2>
            </div>

            <motion.p
              className="mt-7"
              style={{
                fontSize: "0.78rem",
                lineHeight: 1.95,
                color: "var(--color-warm-gray)",
                maxWidth: "34ch",
                letterSpacing: "0.03em",
              }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.35, ease }}
            >
              Inspired by the way morning light falls across still water.
              Each piece in the Lumière collection is designed to catch,
              hold, and give back light. Available in 18K yellow, white,
              and rose gold.
            </motion.p>

            <motion.div
              className="mt-10 flex items-center gap-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5, ease }}
            >
              <Link
                href="#"
                className="flex items-center gap-4 group"
                style={{ textDecoration: "none" }}
              >
                <span className="text-label" style={{ color: "var(--color-chocolate)", letterSpacing: "0.2em" }}>
                  Discover the Edit
                </span>
                <motion.span
                  className="block h-px"
                  style={{ background: "var(--color-chocolate)", width: "2rem" }}
                  whileHover={{ width: "3.5rem" }}
                  transition={{ duration: 0.4, ease }}
                />
              </Link>
            </motion.div>
          </div>

          {/* Right: raw image, no overlay */}
          <motion.div
            className="relative overflow-hidden"
            style={{ aspectRatio: "4/5" }}
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            whileInView={{ clipPath: "inset(0% 0 0 0)" }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{ duration: 1.4, delay: 0.1, ease }}
          >
            <motion.div className="absolute inset-0 w-full h-[116%] -top-[8%]" style={{ y: imgY }}>
              <Image
                src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1200&q=85&auto=format"
                alt="Lumière collection editorial"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </motion.div>

            {/* Caption — inside image, bottom right, editorial style */}
            <div
              className="absolute bottom-4 right-4 text-right"
              style={{ background: "rgba(248,244,239,0.88)", backdropFilter: "blur(4px)", padding: "0.5rem 0.75rem" }}
            >
              <p className="text-label" style={{ color: "var(--color-stone)" }}>
                18K Rose Gold
              </p>
              <p className="text-label" style={{ color: "var(--color-gold)", marginTop: "2px" }}>
                ₹2,40,000
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
