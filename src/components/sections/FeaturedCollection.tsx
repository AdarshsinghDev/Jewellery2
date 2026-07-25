"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { LineReveal, FadeUp } from "@/components/ui/Reveal";

/*
  DESIGN DECISION:
  ─────────────────
  Not a card grid. Not a carousel.
  A staggered editorial roster — like a fashion lookbook page.
  Product 1: tall, bleeds top edge
  Product 2: shorter, offset down, with large price as typography
  Product 3: square, left-heavy
  Product 4: portrait, right edge
  Number indexes visible as editorial elements.
  Hover: image grows, name slides up — nothing else.
*/

const ease = [0.16, 1, 0.3, 1] as const;

const products = [
  {
    id: "01",
    name: "Soleil Ring",
    material: "18K Yellow Gold",
    detail: "Diamond Pavé",
    price: "₹1,85,000",
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900&q=85&auto=format",
  },
  {
    id: "02",
    name: "Aura Pendant",
    material: "18K Rose Gold",
    detail: "Natural Sapphire",
    price: "₹2,40,000",
    tag: "New",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900&q=85&auto=format",
  },
  {
    id: "03",
    name: "Celeste Earrings",
    material: "18K White Gold",
    detail: "South Sea Pearl",
    price: "₹98,000",
    tag: null,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900&q=85&auto=format",
  },
  {
    id: "04",
    name: "Lumière Bracelet",
    material: "18K Gold",
    detail: "2.1ct Diamonds",
    price: "₹3,20,000",
    tag: "Limited",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&q=85&auto=format",
  },
];

/* Vertical offsets to break the grid — desktop only */
const desktopOffsetClasses = ["md:mt-0", "md:mt-16", "md:-mt-4", "md:mt-20"];

export default function FeaturedCollection() {
  return (
    <section
      id="collections"
      style={{
        paddingBlock: "clamp(5rem,10vw,10rem)",
        background: "var(--color-ivory)",
      }}
    >
      <div className="wrap">

        {/* Section header — asymmetric */}
        <div className="flex items-end justify-between mb-16 md:mb-20">
          <div>
            <FadeUp delay={0}>
              <p className="text-label mb-5" style={{ color: "var(--color-stone)" }}>
                Current Season
              </p>
            </FadeUp>
            <div style={{ overflow: "hidden" }}>
              <LineReveal delay={0.1}>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(2.6rem,5vw,5.5rem)",
                    lineHeight: 0.92,
                    fontWeight: 300,
                    letterSpacing: "-0.025em",
                    color: "var(--color-chocolate)",
                  }}
                >
                  Featured Pieces
                </h2>
              </LineReveal>
            </div>
          </div>

          <FadeUp delay={0.2}>
            <Link
              href="#"
              className="hidden md:flex items-center gap-3 group pb-1"
              style={{
                borderBottom: "1px solid var(--color-sand)",
                textDecoration: "none",
              }}
            >
              <span className="text-label" style={{ color: "var(--color-warm-gray)" }}>
                All Pieces
              </span>
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden>
                <path d="M0 4h10M7 1l3 3-3 3" stroke="currentColor" strokeWidth="0.75"
                  style={{ color: "var(--color-warm-gray)" }} />
              </svg>
            </Link>
          </FadeUp>
        </div>

        {/* Product roster */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">
          {products.map((p, i) => (
            <motion.article
              key={p.id}
              className={`group ${desktopOffsetClasses[i]}`}
              style={{
                // offset only on md+ screens
                marginTop: undefined,
              }}
              // We apply desktop offset via a wrapper approach
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.9, delay: i * 0.09, ease }}
            >
              <Link href="#" aria-label={`View ${p.name}`} style={{ textDecoration: "none" }}>

                {/* Image */}
                <div
                  className="relative overflow-hidden"
                  style={{
                    aspectRatio: i === 0 ? "3/4" : i === 1 ? "4/5" : i === 2 ? "1/1" : "3/4",
                    background: "var(--color-parchment)",
                  }}
                >
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />

                  {/* Index number — editorial */}
                  <span
                    className="absolute top-3 left-3 text-label"
                    style={{ color: "rgba(248,244,239,0.5)" }}
                    aria-hidden
                  >
                    {p.id}
                  </span>

                  {/* Tag */}
                  {p.tag && (
                    <span
                      className="absolute top-3 right-3 text-label px-2 py-1"
                      style={{
                        background: "var(--color-ivory)",
                        color: "var(--color-stone)",
                      }}
                    >
                      {p.tag}
                    </span>
                  )}

                  {/* Add to bag — appears on hover, slides from bottom */}
                  <motion.div
                    className="absolute inset-x-0 bottom-0 flex justify-center pb-4"
                    initial={{ opacity: 0, y: 12 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease }}
                  >
                    <span
                      className="text-label px-4 py-2"
                      style={{
                        background: "rgba(248,244,239,0.92)",
                        backdropFilter: "blur(4px)",
                        color: "var(--color-chocolate)",
                        letterSpacing: "0.18em",
                      }}
                    >
                      Add to Bag
                    </span>
                  </motion.div>
                </div>

                {/* Info — minimal */}
                <div className="mt-4">
                  {/* Name slide-up on hover */}
                  <div style={{ overflow: "hidden" }}>
                    <p
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1rem,1.6vw,1.35rem)",
                        fontWeight: 400,
                        letterSpacing: "-0.01em",
                        color: "var(--color-chocolate)",
                        lineHeight: 1.2,
                      }}
                    >
                      {p.name}
                    </p>
                  </div>
                  <p className="mt-1.5 text-label" style={{ color: "var(--color-stone)" }}>
                    {p.material} · {p.detail}
                  </p>
                  <p
                    className="mt-2.5 text-caption"
                    style={{ color: "var(--color-chocolate)", letterSpacing: "0.06em" }}
                  >
                    {p.price}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
