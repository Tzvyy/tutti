"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { useInView } from "framer-motion";
import NumberFlow from "@number-flow/react";
import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";

const STATS = [
  { key: "years", value: 8, suffix: "+" },
  { key: "projects", value: 120, suffix: "" },
  { key: "team", value: 4, suffix: "" },
] as const;

export default function About() {
  const t = useTranslations("about");

  return (
    <section
      id="about"
      className="border-t border-line-strong px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <span className="label-mono">{t("label")}</span>
          </Reveal>
        </div>

        <div className="md:col-span-8">
          <SplitReveal
            as="h2"
            stagger={0.05}
            className="display text-[clamp(1.9rem,4.5vw,3.5rem)] text-foreground"
          >
            {t("heading")}
          </SplitReveal>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <Reveal delay={0.1}>
              <p className="leading-relaxed text-muted">{t("body1")}</p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="leading-relaxed text-muted">{t("body2")}</p>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-3 border-t border-line-strong">
            {STATS.map((stat) => (
              <StatCounter
                key={stat.key}
                value={stat.value}
                suffix={stat.suffix}
                label={t(`stats.${stat.key}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCounter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  return (
    <div
      ref={ref}
      className="border-r border-line last:border-r-0 py-8 pr-4"
    >
      <div className="display text-4xl text-foreground sm:text-6xl">
        <NumberFlow
          value={inView ? value : 0}
          suffix={suffix}
          respectMotionPreference={false}
        />
      </div>
      <div className="label-mono mt-3">{label}</div>
    </div>
  );
}
