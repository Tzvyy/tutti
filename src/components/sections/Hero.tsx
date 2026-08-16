"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Parallax from "@/components/motion/Parallax";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

export default function Hero() {
  const t = useTranslations("hero");
  const reduced = usePrefersReducedMotion();

  const lines = [t("line1"), t("line2"), t("line3")];

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pt-24 sm:px-8"
    >
      {/* Parallax geometric background layer — color + form only, no imagery. */}
      <Parallax
        distance={120}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -right-24 top-10 h-[42vw] w-[42vw] rounded-full bg-gradient-to-b from-davys/15 to-transparent blur-2xl" />
        <div className="absolute left-[8%] top-[22%] h-40 w-px bg-line-strong/40" />
        <div className="absolute right-[14%] bottom-[12%] h-24 w-24 border border-accent/40" />
        <div className="absolute left-[-6%] bottom-[8%] h-[30vw] w-[30vw] rounded-full bg-accent/5 blur-3xl" />
      </Parallax>

      <div className="mx-auto w-full max-w-[1400px]">
        <motion.p
          className="label-mono mb-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {t("kicker")}
        </motion.p>

        <h1 className="display text-foreground text-[clamp(2.75rem,11vw,10rem)]">
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: reduced ? 0 : "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.9,
                  delay: reduced ? 0 : 0.15 + i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {i === 2 ? (
                  <span className="text-accent">{line}</span>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="mt-10 flex max-w-2xl flex-col gap-8 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0.6 }}
        >
          <p className="max-w-md text-base leading-relaxed text-muted">
            {t("lead")}
          </p>
          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-3 border border-line-strong bg-jet px-6 py-4 text-sm text-linen transition-all hover:bg-accent hover:border-accent active:scale-[0.97]"
          >
            <span className="font-mono uppercase tracking-widest">
              {t("cta")}
            </span>
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: reduced ? 0 : 1 }}
      >
        <span className="label-mono flex flex-col items-center gap-2">
          {t("scroll")}
          <motion.span
            aria-hidden
            className="block h-8 w-px bg-line-strong"
            animate={reduced ? {} : { scaleY: [0.3, 1, 0.3], originY: 0 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
