"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FadeUp, LineReveal } from "@/components/ui/Reveal";

/*
  DESIGN: Not a gallery grid with uniform cells.
  A staggered, offset editorial mosaic — like a magazine spread.
  Images have intentional size variation and vertical offset.
  No caption overlay. Tags placed below images.
  Bottom attribution is understated italic text.
*/

const ease = [0.16, 1, 0.3, 1] as const;

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900&q=85&auto=format",
    alt: "Gold ring on skin, natural light",
    label: "Soleil Ring",
    col: "md:col-span-3", row: "md:row-span-2",
    aspect: "aspect-[2/3]",
    offset: "md:mt-0",
  },
  {
    src: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900&q=85&auto=format",
    alt: "Diamond ring close-up editorial",
    label: "Originel Ring",
    col: "md:col-span-4", row: "",
    aspect: "aspect-[16/9]",
    offset: "md:mt-16",
  },
  {
    src: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900&q=85&auto=format",
    alt: "Pearl earring campaign",
    label: "Celeste Earrings",
    col: "md:col-span-2", row: "",
    aspect: "aspect-[3/4]",
    offset: "md:mt-8",
  },
  {
    src: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900&q=85&auto=format",
    alt: "Gold bracelet styled",
    label: "Lumière Bracelet",
    col: "md:col-span-3", row: "",
    aspect: "aspect-[4/3]",
    offset: "md:-mt-8",
  },
];

export default function LifestyleGallery() {
  return (
    <section style={{ paddingBlock: "clamp(5rem,10vw,10rem)", background: "var(--color-parchment)", position: "relative" }}>
      <div className="wrap">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 md:mb-16 gap-6">
          <div>
            <FadeUp delay={0}>
              <p className="text-label mb-4" style={{ color: "var(--color-stone)" }}>As Worn</p>
            </FadeUp>
            <LineReveal delay={0.08}>
              <h2 style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.4rem,4.5vw,5rem)",
                fontWeight: 300,
                lineHeight: 0.92,
                letterSpacing: "-0.025em",
                color: "var(--color-chocolate)",
              }}>
                The Gallery
              </h2>
            </LineReveal>
          </div>
          <FadeUp delay={0.2}>
            <p style={{
              fontSize: "0.7rem", color: "var(--color-stone)",
              maxWidth: "26ch", lineHeight: 1.9, letterSpacing: "0.03em",
              fontStyle: "italic",
            }}>
              Campaign photography by Studio Aure, Paris.
              Natural light only. No retouching.
            </p>
          </FadeUp>
        </div>

        {/* Mosaic */}
        <div
          className="grid grid-cols-2 md:grid-cols-9 gap-3 md:gap-4 items-start"
        >
          {gallery.map((img, i) => (
            <motion.div
              key={i}
              className={`overflow-hidden group ${img.col} ${img.row} ${img.offset}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.9, delay: i * 0.09, ease }}
            >
              <div className={`relative ${img.aspect} overflow-hidden`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width:768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              {/* Label below image */}
              <p style={{
                fontSize: "0.6rem", letterSpacing: "0.18em",
                textTransform: "uppercase", color: "var(--color-stone)",
                marginTop: "0.6rem",
              }}>
                {img.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Attribution */}
        <FadeUp delay={0.15}>
          <div style={{
            marginTop: "clamp(3rem,5vw,4rem)",
            borderTop: "1px solid rgba(212,196,170,0.35)",
            paddingTop: "1.25rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}>
            <p style={{
              fontSize: "0.62rem", letterSpacing: "0.18em",
              textTransform: "uppercase", color: "var(--color-stone)",
              fontStyle: "italic",
            }}>
              @indonordic
            </p>
            <p style={{
              fontSize: "0.62rem", letterSpacing: "0.18em",
              textTransform: "uppercase", color: "var(--color-stone)",
            }}>
              #WornInSilence
            </p>
          </div>
        </FadeUp>

      </div>
    </section>
  );
}
