"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

/*
  NAV ARCHITECTURE:
  ──────────────────────────────────────────────────────
  Transparent on hero. Ivory + border on scroll.
  Left: nav links (monospace, tracked)
  Center: Logo mark (absolute center)
  Right: nav links + BAG [0]
  No box-shadow. No blur except subtle backdrop on scroll.
  Completely disappears on scroll down, reappears on scroll up.
  ──────────────────────────────────────────────────────
*/

const leftLinks  = [{ label: "Collections", href: "#collections" }, { label: "Craftsmanship", href: "#craft" }];
const rightLinks = [{ label: "Story", href: "#story" }, { label: "Atelier", href: "#atelier" }];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Navigation() {
  const [scrolled,  setScrolled]  = useState(false);
  const [visible,   setVisible]   = useState(true);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      setVisible(y < lastY.current || y < 80);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkColor = scrolled ? "#1A1A1A" : "rgba(26,20,14,0.85)";

  return (
    <>
      <motion.header
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 60,
        }}
        animate={{ y: visible ? 0 : -80, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.45, ease }}
      >
        <div
          style={{
            background: scrolled ? "rgba(251,249,246,0.94)" : "transparent",
            backdropFilter: scrolled ? "blur(10px)" : "none",
            borderBottom: scrolled ? "1px solid rgba(212,196,170,0.28)" : "none",
            transition: "background 0.6s ease, border-color 0.6s ease",
          }}
        >
          <div
            style={{
              maxWidth: "1720px",
              margin: "0 auto",
              padding: "0 clamp(1.5rem, 4vw, 4rem)",
              height: "clamp(3.5rem, 5vw, 4.5rem)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              position: "relative",
            }}
          >

            {/* LEFT NAV */}
            <nav className="hidden md:flex items-center gap-8 lg:gap-10" aria-label="Primary left navigation">
              {leftLinks.map((l) => (
                <NavLink key={l.label} href={l.href} color={linkColor}>
                  {l.label}
                </NavLink>
              ))}
            </nav>

            {/* CENTER: Logo — absolute center */}
            <Link
              href="/"
              aria-label="Indo Nordic — Home"
              style={{
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                alignItems: "center",
                textDecoration: "none",
              }}
            >
              <Image
                src="/IndoNordiclogoL.webp"
                alt="Indo Nordic"
                width={160}
                height={48}
                priority
                style={{
                  height: "clamp(1.6rem, 2.2vw, 2.2rem)",
                  width: "auto",
                  filter: scrolled
                    ? "brightness(0) saturate(100%)"
                    : "brightness(0) invert(1)",
                  transition: "filter 0.6s ease",
                }}
              />
            </Link>

            {/* RIGHT NAV */}
            <div className="hidden md:flex items-center gap-8 lg:gap-10" aria-label="Primary right navigation">
              {rightLinks.map((l) => (
                <NavLink key={l.label} href={l.href} color={linkColor}>
                  {l.label}
                </NavLink>
              ))}
              <button
                aria-label="Shopping bag, 0 items"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.575rem",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: linkColor,
                  background: "none",
                  border: "none",
                  
                  padding: "0.35rem 0.75rem",
                  outline: "1px solid",
                  outlineColor: scrolled ? "rgba(26,20,14,0.25)" : "rgba(248,244,239,0.4)",
                  transition: "color 0.6s ease, outline-color 0.6s ease",
                }}
              >
                Bag [0]
              </button>
            </div>

            {/* MOBILE: hamburger / close button */}
            <button
              className="md:hidden ml-auto"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              style={{
                background: "none",
                border: "none",
                padding: "0.5rem",
                position: "relative",
                zIndex: 60,          /* always above the menu overlay (z-40) */
                cursor: "pointer",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    style={{
                      display: "block",
                      height: "1.5px",
                      width: i === 1 ? "16px" : "24px",
                      /* when menu is open → dark lines (ivory bg); else follow scroll state */
                      background: menuOpen ? "#1A1A1A" : scrolled ? "#1A1A1A" : "#FBF9F6",
                      borderRadius: "1px",
                      transition: "background 0.3s ease",
                    }}
                    animate={
                      menuOpen
                        ? i === 0 ? { rotate: 45,  y: 6.5, width: "24px" }
                        : i === 1 ? { opacity: 0,  x: -8 }
                        : { rotate: -45, y: -6.5, width: "24px" }
                        : { rotate: 0, y: 0, opacity: 1, x: 0, width: i === 1 ? "16px" : "24px" }
                    }
                    transition={{ duration: 0.35, ease }}
                  />
                ))}
              </div>
            </button>

          </div>
        </div>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 40,
              background: "#FBF9F6",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "0 clamp(1.5rem, 5vw, 3rem)",
            }}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {[...leftLinks, ...rightLinks].map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.45, delay: i * 0.07 + 0.15, ease }}
                  style={{ borderBottom: "1px solid rgba(212,196,170,0.3)", padding: "1.25rem 0" }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(2.2rem, 8vw, 3.5rem)",
                      fontWeight: 300,
                      letterSpacing: "-0.02em",
                      color: "#1A1A1A",
                      textDecoration: "none",
                      display: "block",
                    }}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              style={{ marginTop: "2.5rem", display: "flex", alignItems: "center", gap: "0.75rem" }}
            >
              <span style={{ display: "block", width: "28px", height: "1px", background: "#B09060" }} />
              <span style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.55rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#9E8E7A",
              }}>
                Indo Nordic Fine Jewelry
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* Reusable nav link with animated underline */
function NavLink({ href, children, color }: { href: string; children: string; color: string }) {
  return (
    <Link
      href={href}
      style={{
        position: "relative",
        fontFamily: "var(--font-sans)",
        fontSize: "0.575rem",
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color,
        textDecoration: "none",
        paddingBottom: "2px",
        transition: "color 0.6s ease",
      }}
      className="group"
    >
      {children}
      {/* Underline animation */}
      <span
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: "1px",
          background: "#B09060",
          width: "0%",
          transition: "width 0.5s cubic-bezier(0.16,1,0.3,1)",
        }}
        className="group-hover:w-full"
      />
    </Link>
  );
}
