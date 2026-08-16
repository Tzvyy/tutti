"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type SplitRevealProps = {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /** Seconds between each word's reveal. */
  stagger?: number;
};

/**
 * Editorial masked headline reveal: split-type breaks the text into lines +
 * words, then GSAP slides each word up from behind its line clip on scroll.
 * split-type and GSAP are dynamically imported (kept out of the main bundle).
 */
export default function SplitReveal({
  children,
  className,
  as: Tag = "h2",
  stagger = 0.06,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const el = ref.current;
    let split: { revert: () => void } | undefined;
    let ctx: { revert: () => void } | undefined;

    (async () => {
      const [{ default: SplitType }, gsapMod, stMod] = await Promise.all([
        import("split-type"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      const gsap = gsapMod.gsap ?? gsapMod.default;
      gsap.registerPlugin(stMod.ScrollTrigger);

      split = new SplitType(el, { types: "lines,words" });

      ctx = gsap.context(() => {
        gsap.set(el, { opacity: 1 });
        gsap.from(el.querySelectorAll(".word"), {
          yPercent: 115,
          duration: 0.9,
          ease: "expo.out",
          stagger,
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
      }, el);
    })();

    return () => {
      ctx?.revert();
      split?.revert();
    };
  }, [children, reduced, stagger]);

  return (
    <Tag
      ref={ref as React.Ref<HTMLHeadingElement>}
      className={className}
      // Hidden until GSAP sets opacity:1, preventing an unsplit flash. When
      // reduced-motion is on we never run the effect, so keep it visible.
      style={reduced ? undefined : { opacity: 0 }}
      data-split-lines
    >
      {children}
    </Tag>
  );
}
