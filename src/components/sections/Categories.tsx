"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FadeUp, LineReveal } from "@/components/ui/Reveal";

/*
  DESIGN: Not a grid of category cards.
  A full-bleed mosaic — each cell a different proportion.
  Text is overlaid only where image is dark enough.
  Hover: name and count slide, image breathes.
  No borders. No card shadows. Pure photography + type.
*/

const ease = [0.16, 1, 0.3, 1] as const;

const cats = [
  { name: "Rings",      count: "42",  image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900&q=85&auto=format",  sizes: "(max-width:768px) 50vw, 25vw" },
  { name: "Necklaces",  count: "38",  image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200&q=85&auto=format", sizes: "(max-width:768px) 100vw, 50vw" },
  { name: "Earrings",   count: "56",  image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900&q=85&auto=format",  sizes: "(max-width:768px) 50vw, 25vw" },
  { name: "Bracelets",  count: "29",  image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1600&q=85&auto=format", sizes: "(max-width:768px) 100vw, 75vw" },
];

export default function Categories() {
  return (
    <section
      style={{ paddingBlock: "clamp(5rem,10vw,10rem)", background: "var(--color-parchment)", position: "relative" }}
    >
      <div className="wrap">

        {/* Header */}
        <div className="flex items-end justify-between mb-12 md:mb-16">
          <div>
            <FadeUp delay={0}>
              <p className="text-label mb-4" style={{ color: "var(--color-stone)" }}>Shop by Category</p>
            </FadeUp>
            <LineReveal delay={0.1}>
              <h2 style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.4rem,4.5vw,5rem)",
                fontWeight: 300,
                lineHeight: 0.92,
                letterSpacing: "-0.025em",
                color: "var(--color-chocolate)",
              }}>
                Every occasion.<br />
                <em style={{ color: "var(--color-gold)" }}>Every form.</em>
              </h2>
            </LineReveal>
          </div>
        </div>

        {/* Mobile: simple 2×2 grid */}
        <div className="grid grid-cols-2 gap-1 md:hidden">
          {cats.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.07, ease }}
            >
              <CatCell
                name={cat.name} count={cat.count} image={cat.image} sizes={cat.sizes}
                aspect="100%"
                wide={false} tall={false}
              />
            </motion.div>
          ))}
        </div>

        {/* Desktop: editorial mosaic */}
        <div
          className="hidden md:grid"
          style={{
            gridTemplateColumns: "repeat(4, 1fr)",
            gridTemplateRows: "auto auto",
            gap: "clamp(0.25rem,0.5vw,0.5rem)",
          }}
        >
          {/* Rings — tall, col 1, rows 1–2 */}
          <motion.div
            style={{ gridColumn: "1", gridRow: "1 / 3" }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.9, delay: 0, ease }}
          >
            <CatCell name={cats[0].name} count={cats[0].count} image={cats[0].image} sizes={cats[0].sizes} aspect="100%" tall />
          </motion.div>

          {/* Necklaces — wide, cols 2–3, row 1 */}
          <motion.div
            style={{ gridColumn: "2 / 4", gridRow: "1" }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.08, ease }}
          >
            <CatCell name={cats[1].name} count={cats[1].count} image={cats[1].image} sizes={cats[1].sizes} aspect="56%" />
          </motion.div>

          {/* Earrings — col 4, row 1 */}
          <motion.div
            style={{ gridColumn: "4", gridRow: "1" }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.14, ease }}
          >
            <CatCell name={cats[2].name} count={cats[2].count} image={cats[2].image} sizes={cats[2].sizes} aspect="100%" />
          </motion.div>

          {/* Bracelets — cols 2–4, row 2 */}
          <motion.div
            style={{ gridColumn: "2 / 5", gridRow: "2" }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.2, ease }}
          >
            <CatCell name={cats[3].name} count={cats[3].count} image={cats[3].image} sizes={cats[3].sizes} aspect="38%" wide />
          </motion.div>
        </div>

      </div>
    </section>
  );
}

function CatCell({ name, count, image, sizes, aspect, tall = false, wide = false }: {
  name: string; count: string; image: string; sizes: string;
  aspect: string; tall?: boolean; wide?: boolean;
}) {
  return (
    <Link href="#" aria-label={`Shop ${name}`} style={{ display: "block", position: "relative", paddingBottom: aspect, overflow: "hidden" }} className="group">
      <div style={{ position: "absolute", inset: 0 }}>
        <Image
          src={image} alt={name} fill sizes={sizes}
          className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
          style={{ objectPosition: wide ? "center 40%" : "center" }}
        />
        {/* Gradient — bottom only, subtle */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(24,20,16,0.6) 0%, rgba(24,20,16,0.08) 45%, transparent 70%)" }} />

        {/* Text */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "clamp(0.875rem,2vw,1.5rem)" }}>
          <p style={{ fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(248,244,239,0.5)", marginBottom: "0.25rem" }}>
            {count} pieces
          </p>
          <h3 style={{
            fontFamily: "var(--font-display)",
            fontSize: wide ? "clamp(1.8rem,3.5vw,3.5rem)" : "clamp(1.3rem,2vw,2rem)",
            fontWeight: 300, lineHeight: 1, letterSpacing: "-0.02em",
            color: "var(--color-ivory)",
          }}>
            {name}
          </h3>
          {/* Shop now — only visible on hover */}
          <motion.span
            style={{
              display: "block", fontSize: "0.55rem", letterSpacing: "0.2em",
              textTransform: "uppercase", color: "var(--color-gold-light)",
              marginTop: "0.5rem",
            }}
            initial={{ opacity: 0, y: 4 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="group-hover:opacity-100 opacity-0 transition-opacity duration-300"
          >
            Shop Now →
          </motion.span>
        </div>
      </div>
    </Link>
  );
}
