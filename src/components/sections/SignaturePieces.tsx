"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { LineReveal, FadeUp } from "@/components/ui/Reveal";

/*
  DESIGN: Alternating full-bleed spreads.
  Odd: image left (bleeds to section edge), text right
  Even: text left, image right (bleeds to section edge)
  Large price as a typographic element, not a tag.
  Enquire is a minimal text link — not a boxed button.
  No card shadows. No rounded corners. Pure editorial.
*/

const ease = [0.16, 1, 0.3, 1] as const;

const pieces = [
  {
    id: 1,
    name: "The Originel Ring",
    material: "22K Gold",
    detail: "1.4ct Diamond",
    price: "₹4,80,000",
    story: "Our founding piece. The ring that started everything. Reissued annually in a limited run of twelve.",
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=1200&q=85&auto=format",
  },
  {
    id: 2,
    name: "Étoile Pendant",
    material: "18K White Gold",
    detail: "Natural Sapphire",
    price: "₹2,95,000",
    story: "Inspired by the star that guided our founder home from his first gem-buying trip in Jaipur.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900&q=85&auto=format",
  },
  {
    id: 3,
    name: "Solitude Band",
    material: "18K Rose Gold",
    detail: "Pavé Setting",
    price: "₹1,65,000",
    story: "Designed for wearing alone. A band that speaks of independence, not absence.",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900&q=85&auto=format",
  },
];

export default function SignaturePieces() {
  return (
    <section style={{ background: "var(--color-ivory)", position: "relative" }}>

      {/* Header — inside wrap, with padding */}
      <div className="wrap" style={{ paddingTop: "clamp(5rem,10vw,10rem)" }}>
        <div className="mb-16 md:mb-20">
          <FadeUp delay={0}>
            <p className="text-label mb-5" style={{ color: "var(--color-stone)" }}>Icons</p>
          </FadeUp>
          <LineReveal delay={0.1}>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.6rem,5vw,5.5rem)",
              fontWeight: 300, lineHeight: 0.92,
              letterSpacing: "-0.025em",
              color: "var(--color-chocolate)",
            }}>
              Signature Pieces
            </h2>
          </LineReveal>
        </div>
      </div>

      {/* Alternating pieces — full width, edge to edge */}
      <div style={{ paddingBottom: "clamp(5rem,10vw,10rem)" }}>
        {pieces.map((piece, i) => (
          <motion.div
            key={piece.id}
            className={`grid grid-cols-1 md:grid-cols-2`}
            style={{ marginBottom: i < pieces.length - 1 ? "clamp(4rem,7vw,7rem)" : 0 }}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 1, ease }}
          >
            {/* Image — alternates side */}
            <div
              className={`relative overflow-hidden group ${i % 2 === 1 ? "md:order-2" : ""}`}
              style={{ aspectRatio: "4/5", minHeight: "320px" }}
            >
              <Image
                src={piece.image}
                alt={piece.name}
                fill
                sizes="(max-width:768px) 100vw, 50vw"
                className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              {/* Piece number overlay */}
              <span
                aria-hidden
                style={{
                  position: "absolute",
                  top: "clamp(1rem,2vw,1.5rem)",
                  right: "clamp(1rem,2vw,1.5rem)",
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(3rem,5vw,5rem)",
                  fontWeight: 300,
                  lineHeight: 1,
                  color: "rgba(248,244,239,0.15)",
                  letterSpacing: "-0.04em",
                }}
              >
                0{i + 1}
              </span>
            </div>

            {/* Text */}
            <div
              className={`flex flex-col justify-center ${i % 2 === 1 ? "md:order-1" : ""}`}
              style={{ padding: "clamp(2rem,5vw,5rem) clamp(1.25rem,5vw,5.5rem)" }}
            >
              <span style={{ display: "block", width: "36px", height: "1px", background: "var(--color-gold)", marginBottom: "2rem" }} />

              <p style={{
                fontSize: "0.6rem", letterSpacing: "0.22em",
                textTransform: "uppercase", color: "var(--color-stone)",
                marginBottom: "0.4rem",
              }}>
                {piece.material}
              </p>
              <p style={{
                fontSize: "0.6rem", letterSpacing: "0.22em",
                textTransform: "uppercase", color: "var(--color-gold-muted)",
                marginBottom: "1.5rem",
              }}>
                {piece.detail}
              </p>

              <h3 style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.8rem,3vw,3rem)",
                fontWeight: 300, lineHeight: 1.05,
                letterSpacing: "-0.02em",
                color: "var(--color-chocolate)",
                marginBottom: "1.25rem",
              }}>
                {piece.name}
              </h3>

              <p style={{
                fontSize: "0.78rem", lineHeight: 1.9,
                color: "var(--color-warm-gray)",
                maxWidth: "34ch", letterSpacing: "0.025em",
                marginBottom: "2.5rem",
              }}>
                {piece.story}
              </p>

              {/* Price + CTA row */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "1.5rem", borderTop: "1px solid rgba(212,196,170,0.35)" }}>
                <p style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.2rem,2vw,1.6rem)",
                  fontWeight: 400,
                  color: "var(--color-chocolate)",
                  letterSpacing: "-0.01em",
                }}>
                  {piece.price}
                </p>
                <Link
                  href="#"
                  style={{
                    display: "inline-flex", alignItems: "center", gap: "0.75rem",
                    fontSize: "0.6rem", letterSpacing: "0.2em",
                    textTransform: "uppercase", color: "var(--color-chocolate)",
                    textDecoration: "none",
                  }}
                >
                  Enquire
                  <span style={{ display: "block", width: "1.75rem", height: "1px", background: "var(--color-chocolate)" }} />
                </Link>
              </div>
            </div>

          </motion.div>
        ))}
      </div>

    </section>
  );
}
