"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { Locale, defaultLocale, translations } from "@/lib/i18n";
import { Content } from "@/types/content";

const STORAGE_KEY = "dan-tran-portfolio-locale";
const LOCALE_EVENT = "dan-tran-portfolio-locale-change";

function isLocale(value: string | null): value is Locale {
  return !!value && value in translations;
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

function getSnapshot(): Locale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    // ignore storage access issues
  }
  return defaultLocale;
}

function getServerSnapshot(): Locale {
  return defaultLocale;
}

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Content;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // 2027 Vietnamese-first round: the root <html lang> attribute is a
  // static build-time value (see src/app/layout.tsx) matching
  // defaultLocale, since this site stays fully statically generated
  // rather than becoming per-request/cookie-aware. This effect is the
  // other half of that design — once the client has mounted and
  // resolved the visitor's *actual* locale (their stored preference, or
  // the same default if none), it corrects the attribute to match,
  // every time locale changes. A first-time visitor's lang attribute is
  // already correct from the server (no correction needed); a returning
  // visitor with a different stored preference gets it corrected here.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new Event(LOCALE_EVENT));
    } catch {
      // ignore storage access issues
    }
  }, []);

  const value = useMemo(
    () => ({ locale, setLocale, t: translations[locale] }),
    [locale, setLocale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
