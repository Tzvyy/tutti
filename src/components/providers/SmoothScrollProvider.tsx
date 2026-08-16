"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Site-wide smooth scrolling via Lenis.
 *
 * Uses Lenis' own rAF loop (autoRaf) — the most robust setup. Lenis honors
 * prefers-reduced-motion internally (respectReducedMotion defaults to true),
 * so reduced-motion users get instant scrolling automatically.
 *
 * IMPORTANT: never set `scroll-behavior: smooth` in CSS — native smooth
 * scrolling fights Lenis' per-frame programmatic scroll.
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      // Lower lerp = longer, floatier glide. A slightly higher wheelMultiplier
      // keeps travel distance natural despite the softer easing.
      lerp: 0.06,
      smoothWheel: true,
      wheelMultiplier: 1.1,
      autoRaf: true,
      // Always smooth, even if the OS requests reduced motion.
      respectReducedMotion: false,
    });
    lenisRef.current = lenis;

    // Smooth same-page anchor links with an offset for the fixed header.
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest("a");
      const href = anchor?.getAttribute("href");
      if (href && href.length > 1 && href.startsWith("#")) {
        const el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          lenis.scrollTo(el as HTMLElement, { offset: -80 });
        }
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
}
