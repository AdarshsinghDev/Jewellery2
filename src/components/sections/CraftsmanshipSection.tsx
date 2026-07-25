"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { LineReveal, FadeUp, ImgReveal } from "@/components/ui/Reveal";

/*
  DESIGN: Dark section on obsidian.
  Left: single full-height image, no caption overlay.
  Right: numbered process steps with thin dividers.
  Step numbers are gold, minimal. Titles in ivory serif.
  Body copy in muted warm tone.
  The image bleeds to the section edge — no padding left.
*/

const ease = [0.16, 1, 0.3, 1] as const;

const steps = [
  {
    num: "01",
    title: "Sourcing",
    body: "Every gemstone is hand-selected at origin — traced, certified, and chosen for its individual character.",
  },
  {
    num: "02",
    title: "Sketching",
    body: "Our designers draw every piece by hand. No digital shortcuts. The pencil line is where the jewelry begins.",
  },
  {
    num: "03",
    title: "Casting",
    body: "Lost-wax casting preserves every intentional curve. The metal remembers the design exactly as drawn.",
  },
  {
    num: "04",
    title: "Setting",
    body: "Each stone is set by a single craftsperson. One hand, one eye, one piece. Never a machine.",
  },
];

export default function CraftsmanshipSection() {
  return (
    <section
      id="craft"
      style={{ background: "var(--color-obsidian)", position: "relative", overflow: "hidden" }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2">

        {/* LEFT: Image — bleeds full height, no padding */}
        <div
          className="relative hidden md:block"
          style={{ minHeight: "clamp(500px,80vh,900px)" }}
        >
          <Image
            src="https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?w=1200&q=85&auto=format"
            alt="Master craftsperson setting a stone"
            fill
            sizes="50vw"
            className="object-cover object-center"
          />
          {/* Right-edge fade to obsidian */}
          <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "6rem", background: "linear-gradient(to right, transparent, var(--color-obsidian))" }} />
        </div>

        {/* RIGHT: Content */}
        <div style={{ padding: "clamp(3rem,8vw,8rem) clamp(1.25rem,5vw,5.5rem) clamp(3rem,8vw,8rem) clamp(1.25rem,4vw,4rem)" }}>

          <FadeUp delay={0}>
            <span style={{ display: "block", width: "36px", height: "1px", background: "var(--color-gold)", marginBottom: "2rem" }} />
            <p className="text-label mb-5" style={{ color: "rgba(176,144,96,0.6)" }}>
              The Making
            </p>
          </FadeUp>

          <div style={{ overflow: "hidden", marginBottom: "clamp(3rem,5vw,5rem)" }}>
            <LineReveal delay={0.1}>
              <h2 style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.4rem,4.5vw,5rem)",
                fontWeight: 300,
                lineHeight: 0.92,
                letterSpacing: "-0.025em",
                color: "var(--color-ivory)",
              }}>
                Crafted by hand.<br />
                <em style={{ color: "var(--color-gold)" }}>Nothing else.</em>
              </h2>
            </LineReveal>
          </div>

          <FadeUp delay={0.2}>
            <p style={{
              fontSize: "0.75rem", lineHeight: 1.9,
              color: "rgba(158,142,122,0.7)",
              maxWidth: "36ch", letterSpacing: "0.03em",
              marginBottom: "clamp(2.5rem,4vw,4rem)",
            }}>
              Fourteen master craftspeople. Each a minimum of a decade
              in a single discipline. Nothing rushed. Nothing outsourced.
            </p>
          </FadeUp>

          {/* Steps */}
          <div>
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease }}
                style={{
                  display: "flex", gap: "clamp(1rem,2vw,2rem)",
                  padding: "clamp(1.25rem,2vw,1.75rem) 0",
                  borderBottom: "1px solid rgba(248,244,239,0.07)",
                  alignItems: "flex-start",
                }}
              >
                {/* Number */}
                <span style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.2rem,1.5vw,1.5rem)",
                  fontWeight: 300,
                  color: "var(--color-gold-muted)",
                  lineHeight: 1.2,
                  minWidth: "2rem",
                  flexShrink: 0,
                  fontStyle: "italic",
                }}>
                  {s.num}
                </span>
                <div>
                  <p style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.2rem,1.8vw,1.7rem)",
                    fontWeight: 300,
                    color: "var(--color-ivory)",
                    letterSpacing: "-0.015em",
                    lineHeight: 1.1,
                    marginBottom: "0.6rem",
                  }}>
                    {s.title}
                  </p>
                  <p style={{
                    fontSize: "0.72rem", lineHeight: 1.9,
                    color: "rgba(158,142,122,0.65)",
                    letterSpacing: "0.03em",
                    maxWidth: "34ch",
                  }}>
                    {s.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
