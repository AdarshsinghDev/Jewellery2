"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeUp } from "@/components/ui/Reveal";

/*
  DESIGN DECISION:
  ─────────────────
  NO background image at all. Pure typography.
  Inspired by COS, Celine, and Acne Studios — sections that use
  raw type at scale as the primary visual element.
  Background is deep chocolate. Type is ivory.
  The headline wraps deliberately — not trying to fit in one line.
  Three short statements stacked. No decoration.
  The restraint IS the design.
*/

const ease = [0.16, 1, 0.3, 1] as const;

const lines = [
  { roman: "I.", statement: "Jewelry is not decoration." },
  { roman: "II.", statement: "It is autobiography." },
  { roman: "III.", statement: "Wear what is true." },
];

export default function PhilosophySection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
    layoutEffect: false,
  });
  const textY = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);

  return (
    <section
      ref={ref}
      id="atelier"
      style={{
        paddingBlock: "clamp(6rem,12vw,14rem)",
        background: "var(--color-obsidian)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div className="wrap">

        <FadeUp delay={0}>
          <span className="rule-gold mb-10 block" />
          <p className="text-label mb-12 md:mb-16" style={{ color: "rgba(176,144,96,0.55)" }}>
            Brand Philosophy
          </p>
        </FadeUp>

        <motion.div style={{ y: textY }}>
          {lines.map((l, i) => (
            <motion.div
              key={l.roman}
              className="flex items-baseline gap-6 md:gap-10"
              style={{
                paddingBlock: "clamp(1.5rem,3vw,3rem)",
                borderTop: "1px solid rgba(248,244,239,0.06)",
              }}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.9, delay: i * 0.12, ease }}
            >
              {/* Roman numeral — muted, small */}
              <span
                className="flex-shrink-0"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(0.75rem,1vw,1rem)",
                  fontWeight: 400,
                  color: "rgba(176,144,96,0.45)",
                  minWidth: "2rem",
                  letterSpacing: "0.06em",
                }}
              >
                {l.roman}
              </span>

              {/* Main statement — large */}
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.2rem,5vw,6rem)",
                  fontWeight: 300,
                  lineHeight: 0.95,
                  letterSpacing: "-0.025em",
                  color: i === 1 ? "var(--color-gold)" : "var(--color-ivory)",
                  fontStyle: i === 1 ? "italic" : "normal",
                }}
              >
                {l.statement}
              </h2>
            </motion.div>
          ))}

          {/* Final line — border bottom */}
          <div style={{ borderTop: "1px solid rgba(248,244,239,0.06)" }} />
        </motion.div>

        {/* Bottom coda */}
        <FadeUp delay={0.45}>
          <p
            className="mt-16 md:mt-20 max-w-xl"
            style={{
              fontSize: "0.78rem",
              lineHeight: 1.95,
              color: "rgba(248,244,239,0.35)",
              letterSpacing: "0.04em",
            }}
          >
            Every piece you choose tells the world something about who you are.
            We design for those who understand that restraint is a form of power —
            and that the right piece says everything without making a sound.
          </p>
        </FadeUp>

        {/* Three pillars — footnote style */}
        <FadeUp delay={0.55}>
          <div
            className="mt-12 flex flex-col md:flex-row gap-8 md:gap-0"
            style={{
              borderTop: "1px solid rgba(248,244,239,0.06)",
              paddingTop: "2rem",
            }}
          >
            {[
              { word: "Restraint", desc: "Less, always." },
              { word: "Permanence", desc: "Made to outlast you." },
              { word: "Honesty", desc: "Only what matters." },
            ].map((p, i) => (
              <div
                key={p.word}
                className="flex-1"
                style={{
                  paddingLeft: i > 0 ? "clamp(1.5rem,3vw,3rem)" : 0,
                  borderLeft: i > 0 ? "1px solid rgba(248,244,239,0.06)" : "none",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1rem,1.5vw,1.3rem)",
                    fontWeight: 400,
                    fontStyle: "italic",
                    color: "var(--color-gold-light)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {p.word}
                </p>
                <p className="text-label mt-1.5" style={{ color: "rgba(248,244,239,0.25)" }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </FadeUp>

      </div>
    </section>
  );
}
