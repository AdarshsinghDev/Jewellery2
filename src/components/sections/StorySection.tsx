"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LineReveal, FadeUp, FadeIn } from "@/components/ui/Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

export default function StorySection() {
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
      id="story"
      style={{
        paddingBlock: "clamp(6rem, 12vw, 12rem)",
        background: "var(--color-ivory)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div className="wrap">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0 items-center">

          {/* ── Left: Image ── */}
          <FadeIn delay={0.1} className="md:col-span-5">
            <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
              <motion.div
                className="absolute inset-0 w-full h-[120%] -top-[10%]"
                style={{ y: imgY }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?w=1200&q=85&auto=format"
                  alt="Goldsmith at work in Paris atelier"
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </motion.div>

              {/* Atelier label — bottom left, not top right */}
              <motion.div
                className="absolute bottom-6 left-6 px-5 py-4"
                style={{ background: "rgba(251,249,246,0.93)", backdropFilter: "blur(8px)" }}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5, ease }}
              >
                <p style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.55rem",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "var(--color-stone)",
                  marginBottom: "0.35rem",
                }}>
                  Paris Atelier
                </p>
                <p style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.1rem",
                  fontWeight: 400,
                  fontStyle: "italic",
                  color: "var(--color-chocolate)",
                  lineHeight: 1.1,
                }}>
                  Est. 1998
                </p>
              </motion.div>
            </div>
          </FadeIn>

          {/* ── Right: Copy — generous spacing throughout ── */}
          <div
            className="md:col-span-7 pt-12 md:pt-0"
            style={{ paddingLeft: "clamp(0rem, 7vw, 7rem)" }}
          >

            {/* Gold rule — standalone, full breathing room */}
            <FadeUp delay={0.05}>
              <span style={{
                display: "block",
                width: "40px",
                height: "1px",
                background: "var(--color-gold)",
                marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
              }} />
            </FadeUp>

            {/* Eyebrow label — with proper gap below */}
            <FadeUp delay={0.12}>
              <p style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.6rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--color-stone)",
                marginBottom: "clamp(1.25rem, 2.5vw, 2rem)",
              }}>
                Our Story
              </p>
            </FadeUp>

            {/* Headline — with gap below */}
            <div style={{ overflow: "hidden", marginBottom: "clamp(2rem, 4vw, 3.5rem)" }}>
              <LineReveal delay={0.2}>
                <h2 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.4rem, 4.5vw, 5rem)",
                  lineHeight: 1.0,
                  fontWeight: 400,
                  letterSpacing: "-0.025em",
                  color: "var(--color-chocolate)",
                }}>
                  Born from
                  <em style={{
                    color: "var(--color-gold)",
                    display: "block",
                    fontStyle: "italic",
                    lineHeight: 1.0,
                  }}>
                    obsession.
                  </em>
                </h2>
              </LineReveal>
            </div>

            {/* Body copy — each paragraph properly spaced */}
            <FadeUp delay={0.32}>
              <p style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.875rem",
                fontWeight: 300,
                lineHeight: 1.95,
                color: "var(--color-warm-gray)",
                maxWidth: "38ch",
                letterSpacing: "0.02em",
                marginBottom: "clamp(1.25rem, 2vw, 1.75rem)",
              }}>
                Indo Nordic began in a small Parisian atelier in 1998. Our founder,
                a jeweler with twenty years of experience in Place Vendôme,
                believed fine jewelry should not merely be worn — it should be{" "}
                <em style={{ fontStyle: "italic", color: "var(--color-chocolate)" }}>felt</em>.
              </p>
            </FadeUp>

            <FadeUp delay={0.42}>
              <p style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.875rem",
                fontWeight: 300,
                lineHeight: 1.95,
                color: "var(--color-warm-gray)",
                maxWidth: "38ch",
                letterSpacing: "0.02em",
              }}>
                Today, every piece leaves the atelier carrying that same conviction —
                a quiet insistence on permanence, beauty, and the human hand.
              </p>
            </FadeUp>

            {/* Stats row — generous top margin and internal spacing */}
            <FadeUp delay={0.52}>
              <div
                className="grid grid-cols-3"
                style={{
                  marginTop: "clamp(3rem, 5vw, 4.5rem)",
                  paddingTop: "clamp(2rem, 3.5vw, 3rem)",
                  borderTop: "1px solid rgba(212,196,170,0.4)",
                }}
              >
                {[
                  { num: "27",    unit: "Years of craft" },
                  { num: "3.4k+", unit: "Pieces created" },
                  { num: "100%",  unit: "By hand" },
                ].map((s, i) => (
                  <div
                    key={s.unit}
                    style={{
                      paddingRight: i < 2 ? "clamp(1.5rem, 2.5vw, 2.5rem)" : 0,
                      borderRight: i < 2 ? "1px solid rgba(212,196,170,0.35)" : "none",
                      paddingLeft: i > 0 ? "clamp(1.5rem, 2.5vw, 2.5rem)" : 0,
                    }}
                  >
                    <p style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.6rem, 3vw, 2.6rem)",
                      fontWeight: 400,
                      color: "var(--color-chocolate)",
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                      marginBottom: "0.6rem",
                    }}>
                      {s.num}
                    </p>
                    <p style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "0.55rem",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--color-stone)",
                      lineHeight: 1.4,
                    }}>
                      {s.unit}
                    </p>
                  </div>
                ))}
              </div>
            </FadeUp>

          </div>
        </div>
      </div>
    </section>
  );
}
