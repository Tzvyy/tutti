"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import ContactForm from "./ContactForm";
import { site } from "@/lib/site";

export default function Contact() {
  const t = useTranslations("contact");
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — mailto link remains usable */
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-line-strong px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <span className="label-mono">{t("label")}</span>
        </Reveal>

        <SplitReveal
          as="h2"
          stagger={0.08}
          className="display mt-6 text-[clamp(3rem,15vw,12rem)] leading-[0.85] text-foreground"
        >
          {t("heading")}
        </SplitReveal>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-md text-base leading-relaxed text-muted">
            {t("lead")}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          {/* Contact method cards */}
          <div className="space-y-px">
            <Reveal>
              <ContactCard
                label={t("phone")}
                value={site.phoneDisplay}
                href={`tel:${site.phoneRaw}`}
              />
            </Reveal>
            <Reveal delay={0.05}>
              <ContactCard
                label={t("whatsapp")}
                value={site.phoneDisplay}
                href={site.whatsapp}
                external
              />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="group flex items-center justify-between border border-line-strong px-6 py-6 transition-colors hover:bg-jet hover:text-linen">
                <a
                  href={`mailto:${site.email}`}
                  className="flex-1 min-w-0"
                  aria-label={t("email")}
                >
                  <span className="label-mono block group-hover:!text-linen/60">
                    {t("email")}
                  </span>
                  <span className="mt-2 block truncate font-mono text-lg">
                    {site.email}
                  </span>
                </a>
                <button
                  onClick={copyEmail}
                  data-press
                  className="ml-4 shrink-0 border border-current px-3 py-2 font-mono text-xs uppercase tracking-widest hover:bg-accent hover:border-accent hover:text-linen"
                  aria-label={t("copy")}
                >
                  {copied ? t("copied") : t("copy")}
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="flex gap-px pt-px">
                <SocialLink href={site.social.linkedin} label="LinkedIn" />
                <SocialLink href={site.social.instagram} label="Instagram" />
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  label,
  value,
  href,
  external,
}: {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      data-press
      className="group flex items-center justify-between border border-line-strong px-6 py-6 hover:bg-jet hover:text-linen"
    >
      <span>
        <span className="label-mono block group-hover:!text-linen/60">
          {label}
        </span>
        <span className="mt-2 block font-mono text-lg">{value}</span>
      </span>
      <span className="transition-transform group-hover:translate-x-1">→</span>
    </a>
  );
}

function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-press
      className="flex-1 border border-line-strong px-6 py-4 text-center font-mono text-xs uppercase tracking-widest hover:bg-accent hover:border-accent hover:text-linen"
    >
      {label}
    </a>
  );
}
