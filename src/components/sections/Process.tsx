"use client";

import { useTranslations } from "next-intl";
import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const STEPS = [
  { num: "01", key: "p1" },
  { num: "02", key: "p2" },
  { num: "03", key: "p3" },
  { num: "04", key: "p4" },
] as const;

export default function Process() {
  const t = useTranslations("process");

  return (
    <section
      id="process"
      className="border-t border-line-strong px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <span className="label-mono">{t("label")}</span>
          </Reveal>
          <SplitReveal
            as="h2"
            stagger={0.05}
            className="display text-[clamp(1.9rem,4.5vw,3.5rem)] text-foreground"
          >
            {t("heading")}
          </SplitReveal>
        </div>

        <Stagger className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <StaggerItem
              key={step.key}
              className="group relative border border-line p-6 transition-colors hover:border-accent sm:p-8"
            >
              <span className="font-mono text-sm text-muted transition-colors group-hover:text-accent">
                {step.num}
              </span>
              <h3 className="display mt-6 text-2xl text-foreground sm:text-3xl">
                {t(`steps.${step.key}.title`)}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {t(`steps.${step.key}.desc`)}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
