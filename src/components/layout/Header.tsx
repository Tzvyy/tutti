"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import SettingsPanel from "./SettingsPanel";

const NAV = [
  { href: "#about", key: "about" },
  { href: "#services", key: "services" },
  { href: "#process", key: "process" },
  { href: "#contact", key: "contact" },
] as const;

export default function Header() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-30 border-b transition-all duration-300 ${
          scrolled
            ? "border-line-strong bg-linen/90 backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1400px] items-center justify-between px-5 transition-all duration-300 sm:px-8 ${
            scrolled ? "h-14" : "h-20"
          }`}
        >
          <a
            href="#top"
            className="display text-2xl tracking-tighter text-jet"
            aria-label="TUTTI — home"
          >
            TUTTI<span className="text-accent">.</span>
          </a>

          <nav
            aria-label={t("menu")}
            className="hidden items-center gap-8 md:flex"
          >
            {NAV.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="link-draw label-mono !text-jet hover:!text-accent-strong transition-colors"
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setSettingsOpen(true)}
            aria-label={t("openSettings")}
            aria-haspopup="dialog"
            data-press
            className="grid h-10 w-10 place-items-center border border-line-strong text-jet hover:bg-jet hover:text-linen"
          >
            <GearIcon />
          </button>
        </div>
      </header>

      <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}

function GearIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" />
    </svg>
  );
}
