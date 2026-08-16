"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { useLocale, type Locale } from "@/i18n/LocaleProvider";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const LOCALES: { code: Locale; label: string }[] = [
  { code: "pt", label: "PT-BR" },
  { code: "en", label: "EN" },
];

export default function SettingsPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const t = useTranslations();
  const { locale, setLocale } = useLocale();

  // Close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-jet/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 h-full w-full max-w-sm border-l border-line-strong bg-linen text-jet flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label={t("settings.title")}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between border-b border-line-strong px-6 py-5">
              <span className="label-mono !text-jet">{t("settings.title")}</span>
              <button
                onClick={onClose}
                aria-label={t("nav.closeSettings")}
                className="grid h-9 w-9 place-items-center border border-line-strong transition-colors hover:bg-jet hover:text-linen"
              >
                <span aria-hidden className="text-lg leading-none">
                  ×
                </span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8 space-y-10">
              <section>
                <h3 className="label-mono !text-davys mb-4">
                  {t("settings.language")}
                </h3>
                <div className="flex border border-line-strong">
                  {LOCALES.map((l) => {
                    const active = locale === l.code;
                    return (
                      <button
                        key={l.code}
                        onClick={() => setLocale(l.code)}
                        aria-pressed={active}
                        data-press
                        className={cn(
                          "flex-1 py-3 font-mono text-sm tracking-widest",
                          active
                            ? "bg-jet text-linen"
                            : "bg-transparent text-jet hover:bg-jet/10"
                        )}
                      >
                        {l.label}
                      </button>
                    );
                  })}
                </div>
              </section>

              <section>
                <h3 className="label-mono !text-davys mb-4">
                  {t("settings.quickContact")}
                </h3>
                <div className="space-y-px">
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="block border border-line-strong px-4 py-4 text-sm transition-colors hover:bg-accent hover:text-linen hover:border-accent"
                  >
                    {t("settings.talkToUs")} →
                  </a>
                  <a
                    href={`tel:${site.phoneRaw}`}
                    className="block border border-line-strong px-4 py-4 font-mono text-sm transition-colors hover:bg-jet hover:text-linen"
                  >
                    {site.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="block border border-line-strong px-4 py-4 font-mono text-sm transition-colors hover:bg-jet hover:text-linen break-all"
                  >
                    {site.email}
                  </a>
                </div>
              </section>
            </div>

            <div className="border-t border-line-strong px-6 py-5">
              <span className="label-mono !text-davys">TUTTI © {new Date().getFullYear()}</span>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
