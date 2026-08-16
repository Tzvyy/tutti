"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type ParallaxProps = {
  children: React.ReactNode;
  className?: string;
  /**
   * Vertical travel in px across the scroll range. Positive = moves down
   * slower than scroll (recedes); negative = moves up (advances).
   */
  distance?: number;
};

/**
 * Subtle GSAP + ScrollTrigger parallax. GSAP is dynamically imported so the
 * library is code-split out of the initial bundle.
 */
export default function Parallax({
  children,
  className,
  distance = 80,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const el = ref.current;
    let ctx: { revert: () => void } | undefined;

    (async () => {
      const gsapMod = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      const gsap = gsapMod.gsap ?? gsapMod.default;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { y: -distance / 2 },
          {
            y: distance / 2,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    })();

    return () => ctx?.revert();
  }, [distance, reduced]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
