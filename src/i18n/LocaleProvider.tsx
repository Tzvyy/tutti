"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { NextIntlClientProvider } from "next-intl";
import en from "./messages/en";
import pt from "./messages/pt";

export type Locale = "en" | "pt";

const MESSAGES = { en, pt } as const;
const STORAGE_KEY = "tutti.locale";
const DEFAULT_LOCALE: Locale = "pt";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

/**
 * Best-effort geo/language guess: Portuguese if the visitor looks Brazilian
 * (pt language or a Brazil timezone), English otherwise. Any explicit toggle
 * is persisted and always takes precedence over this heuristic.
 */
function detectLocale(): Locale {
  const langs = [
    ...(navigator.languages ?? []),
    navigator.language,
  ].filter(Boolean) as string[];

  if (langs.some((l) => l.toLowerCase().startsWith("pt"))) return "pt";

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    // Covers America/Sao_Paulo, Bahia, Fortaleza, Manaus, Recife, etc.
    if (tz.startsWith("America/") && BRAZIL_TZ.has(tz)) return "pt";
  } catch {
    /* Intl unavailable — fall through */
  }

  return "en";
}

const BRAZIL_TZ = new Set([
  "America/Sao_Paulo",
  "America/Bahia",
  "America/Fortaleza",
  "America/Recife",
  "America/Maceio",
  "America/Belem",
  "America/Araguaina",
  "America/Manaus",
  "America/Campo_Grande",
  "America/Cuiaba",
  "America/Porto_Velho",
  "America/Boa_Vista",
  "America/Rio_Branco",
  "America/Santarem",
  "America/Eirunepe",
  "America/Noronha",
]);

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}

export default function LocaleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  // Restore the persisted choice after mount. This intentionally runs
  // post-hydration to avoid an SSR/client text mismatch; the initial paint
  // uses DEFAULT_LOCALE, then upgrades to the stored/detected preference.
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored === "en" || stored === "pt") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocaleState(stored);
      return;
    }
    // No saved choice: Portuguese for Brazil, English for everyone else.
    const detected = detectLocale();
    if (detected !== DEFAULT_LOCALE) setLocaleState(detected);
  }, []);

  // Keep <html lang> in sync for a11y + SEO.
  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next = prev === "pt" ? "en" : "pt";
      window.localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ locale, setLocale, toggleLocale }),
    [locale, setLocale, toggleLocale]
  );

  return (
    <LocaleContext.Provider value={value}>
      <NextIntlClientProvider
        locale={locale}
        messages={MESSAGES[locale]}
        timeZone="America/Sao_Paulo"
      >
        {children}
      </NextIntlClientProvider>
    </LocaleContext.Provider>
  );
}
