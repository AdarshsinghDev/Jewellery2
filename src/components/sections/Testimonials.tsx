"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeUp } from "@/components/ui/Reveal";

/*
  DESIGN DECISION:
  ─────────────────
  Not a carousel. Not stars. Not profile photos.
  A single large quote at a time, switchable via minimal text tabs.
  The quote uses massive opening quote mark as a typographic element.
  The attribution is tiny, precise.
  Inspired by Kinfolk magazine pull-quotes.
  Background: ivory. This should feel like reading a book.
*/

const testimonials = [
  {
    quote: "I wear the Originel Ring every day. It is the only piece of jewelry I own that makes me feel more like myself, not less.",
    name: "Priya Mehta",
    detail: "Architect · Mumbai · Since 2019",
  },
  {
    quote: "Indo Nordic doesn't make jewelry that shouts. It makes jewelry that whispers truths. There is a rare integrity in that.",
    name: "Claudine Bernard",
    detail: "Editor · Paris · Since 2016",
  },
  {
    quote: "Nothing compares to the feeling of a piece made knowing you would wear it for thirty years.",
    name: "Ananya Kapoor",
    detail: "Creative Director · Delhi · Since 2021",
  },
  {
    quote: "The bracelet arrived wrapped in a single piece of linen. No excess. That told me everything about the brand.",
    name: "Miriam Osei",
    detail: "Curator · London · Since 2022",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section
      style={{
        paddingBlock: "clamp(5rem,10vw,10rem)",
        background: "var(--color-ivory)",
      }}
    >
      <div className="wrap">

        {/* Label */}
        <FadeUp delay={0}>
          <p className="text-label mb-16 md:mb-20" style={{ color: "var(--color-stone)" }}>
            Voices
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-10 md:gap-0">

          {/* Name tabs — left column */}
          <div className="md:col-span-3">
            <div className="flex md:flex-col gap-3 md:gap-0 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
              {testimonials.map((t, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className=" text-left flex-shrink-0 md:flex-shrink"
                  style={{
                    padding: "1rem 0",
                    background: "none",
                    border: "none",
                    borderBottom: "1px solid rgba(212,196,170,0.3)",
                  }}
                >
                  <span
                    className="text-caption block transition-colors duration-300"
                    style={{
                      color: active === i ? "var(--color-chocolate)" : "var(--color-stone)",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {t.name.split(" ")[0]}
                  </span>
                  <motion.div
                    style={{
                      height: "1px",
                      background: "var(--color-gold)",
                      marginTop: "6px",
                    }}
                    animate={{ scaleX: active === i ? 1 : 0, originX: 0 }}
                    transition={{ duration: 0.5, ease }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Quote — right col */}
          <div
            className="md:col-span-9 md:pl-16 lg:pl-24"
            style={{ minHeight: "clamp(200px,30vh,320px)" }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.55, ease }}
              >
                {/* Oversized quote mark */}
                <span
                  aria-hidden
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(4rem,8vw,8rem)",
                    fontWeight: 300,
                    lineHeight: 0.6,
                    color: "var(--color-champagne)",
                    display: "block",
                    marginBottom: "1.5rem",
                  }}
                >
                  "
                </span>

                <blockquote
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.5rem,2.8vw,2.5rem)",
                    fontWeight: 300,
                    lineHeight: 1.35,
                    letterSpacing: "-0.015em",
                    color: "var(--color-chocolate)",
                    maxWidth: "26em",
                  }}
                >
                  {testimonials[active].quote}
                </blockquote>

                <div
                  className="flex items-center gap-4 mt-8"
                  style={{
                    paddingTop: "1.5rem",
                    borderTop: "1px solid rgba(212,196,170,0.35)",
                  }}
                >
                  <span className="rule-gold flex-shrink-0" />
                  <div>
                    <p
                      style={{
                        fontSize: "0.65rem",
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: "var(--color-chocolate)",
                        fontWeight: 500,
                      }}
                    >
                      {testimonials[active].name}
                    </p>
                    <p className="text-label mt-0.5" style={{ color: "var(--color-stone)" }}>
                      {testimonials[active].detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
