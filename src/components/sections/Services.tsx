"use client";

import { useTranslations } from "next-intl";
import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const ITEMS = [
  { num: "01", key: "s1" },
  { num: "02", key: "s2" },
  { num: "03", key: "s3" },
  { num: "04", key: "s4" },
] as const;

export default function Services() {
  const t = useTranslations("services");

  return (
    <section
      id="services"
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

        <Stagger className="border-t border-line-strong">
          {ITEMS.map((item) => (
            <StaggerItem key={item.key}>
              <a
                href="#contact"
                className="group grid grid-cols-[auto_1fr] items-baseline gap-x-6 border-b border-line py-8 transition-colors hover:bg-jet sm:grid-cols-[6rem_1fr_1fr] sm:py-10"
              >
                <span className="font-mono text-sm text-muted transition-colors group-hover:text-accent">
                  {item.num}
                </span>
                <h3 className="display text-[clamp(1.75rem,5vw,3.25rem)] text-foreground transition-all duration-300 group-hover:translate-x-2 group-hover:text-linen">
                  {t(`items.${item.key}.title`)}
                </h3>
                <p className="col-span-2 mt-3 max-w-sm text-sm leading-relaxed text-muted transition-colors group-hover:text-linen/70 sm:col-span-1 sm:mt-0 sm:justify-self-end sm:text-right">
                  {t(`items.${item.key}.desc`)}
                </p>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
