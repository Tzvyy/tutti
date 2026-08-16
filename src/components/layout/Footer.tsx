"use client";

import { useTranslations } from "next-intl";
import { site } from "@/lib/site";

const LINKS = [
  { href: "#about", key: "about" },
  { href: "#services", key: "services" },
  { href: "#process", key: "process" },
  { href: "#contact", key: "contact" },
] as const;

export default function Footer() {
  const t = useTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-line-strong px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <a
              href="#top"
              className="display text-4xl tracking-tighter text-foreground"
            >
              TUTTI<span className="text-accent">.</span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-muted">
              {t("footer.built")}
            </p>
          </div>

          <nav
            aria-label={t("nav.menu")}
            className="flex flex-wrap gap-x-8 gap-y-3"
          >
            {LINKS.map((l) => (
              <a
                key={l.key}
                href={l.href}
                className="link-draw label-mono hover:!text-accent-strong"
              >
                {t(`nav.${l.key}`)}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-start gap-2 font-mono text-sm text-muted">
            <a
              href={`mailto:${site.email}`}
              className="link-draw break-all"
            >
              {site.email}
            </a>
            <a href={`tel:${site.phoneRaw}`} className="link-draw">
              {site.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span className="label-mono">
            © {year} {site.name}. {t("footer.rights")}
          </span>
          <span className="label-mono">{t("footer.tagline")}</span>
        </div>
      </div>
    </footer>
  );
}
