"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeUp } from "@/components/ui/Reveal";

/*
  DESIGN DECISION:
  ─────────────────
  Not a subscription box. Not a form in a box.
  Full-width section. Left half: editorial copy.
  Right half: the single input, no label visible (placeholder), no box.
  The submit is just an arrow — a minimal directional element.
  Inspired by how luxury print magazines handle direct mail sign-ups.
  Background: deep champagne. This section should feel warm and exclusive.
*/

const ease = [0.16, 1, 0.3, 1] as const;

export default function Newsletter() {
  const [email, setEmail]       = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused]   = useState(false);

  return (
    <section
      style={{
        paddingBlock: "clamp(5rem,10vw,10rem)",
        background: "var(--color-champagne)",
      }}
    >
      <div className="wrap">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-end">

          {/* Left: editorial copy */}
          <div>
            <FadeUp delay={0}>
              <span className="rule-gold mb-8 block" />
              <p className="text-label mb-6" style={{ color: "var(--color-stone)" }}>
                Private Access
              </p>
            </FadeUp>

            <div style={{ overflow: "hidden" }}>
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
                transition={{ duration: 1.0, delay: 0.1, ease }}
              >
                Enter the<br />
                <em style={{ color: "var(--color-gold-muted)" }}>inner circle.</em>
              </motion.h2>
            </div>

            <FadeUp delay={0.3}>
              <p
                className="mt-7"
                style={{
                  fontSize: "0.78rem",
                  lineHeight: 1.95,
                  color: "var(--color-warm-gray)",
                  maxWidth: "34ch",
                  letterSpacing: "0.03em",
                }}
              >
                Private previews. First access to limited editions.
                Notes from the atelier. No noise. Never shared.
                Unsubscribe whenever you wish.
              </p>
            </FadeUp>
          </div>

          {/* Right: minimal form */}
          <FadeUp delay={0.2}>
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={(e) => { e.preventDefault(); if (email) setSubmitted(true); }}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Large input — no border box, just bottom border */}
                  <div className="relative" style={{ marginBottom: "2rem" }}>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                      placeholder="Your email address"
                      className="w-full bg-transparent outline-none"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.3rem,2.5vw,2.2rem)",
                        fontWeight: 300,
                        letterSpacing: "-0.01em",
                        color: "var(--color-chocolate)",
                        padding: "0.5rem 0 1rem",
                        
                      }}
                      aria-label="Email address"
                    />
                    {/* Animated bottom border */}
                    <div style={{ position: "relative", height: "1px" }}>
                      <div style={{ position: "absolute", inset: 0, background: "rgba(212,196,170,0.5)" }} />
                      <motion.div
                        style={{ position: "absolute", inset: 0, background: "var(--color-chocolate)" }}
                        animate={{ scaleX: focused ? 1 : 0, originX: 0 }}
                        transition={{ duration: 0.5, ease }}
                      />
                    </div>
                  </div>

                  {/* Submit — just text + arrow, no button box */}
                  <button
                    type="submit"
                    className=" flex items-center gap-4 group"
                    style={{ background: "none", border: "none", padding: 0 }}
                  >
                    <span
                      className="text-label"
                      style={{ color: "var(--color-chocolate)", letterSpacing: "0.22em" }}
                    >
                      Join the circle
                    </span>
                    <motion.span
                      className="block h-px"
                      style={{ background: "var(--color-chocolate)", width: "2rem" }}
                      whileHover={{ width: "3.5rem" }}
                      transition={{ duration: 0.4, ease }}
                    />
                  </button>

                  <p className="mt-6 text-label" style={{ color: "rgba(107,96,88,0.5)" }}>
                    We respect your privacy. Always.
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="thanks"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease }}
                >
                  <span className="rule-gold mb-6 block" />
                  <p
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.6rem,3vw,2.8rem)",
                      fontWeight: 300,
                      fontStyle: "italic",
                      color: "var(--color-chocolate)",
                      letterSpacing: "-0.015em",
                    }}
                  >
                    Welcome. You're inside.
                  </p>
                  <p className="text-label mt-4" style={{ color: "var(--color-stone)" }}>
                    Expect a note from us soon.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </FadeUp>

        </div>
      </div>
    </section>
  );
}
