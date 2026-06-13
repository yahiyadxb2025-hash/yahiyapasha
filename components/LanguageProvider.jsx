"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { getContent } from "@/lib/content";

const LanguageContext = createContext({
  lang: "en",
  setLang: () => {},
  c: getContent("en"),
});

const STORAGE_KEY = "yp-lang";

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");

  // Restore preference on mount.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "ur") setLangState(saved);
    } catch {
      /* ignore */
    }
  }, []);

  const setLang = (next) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  };

  const value = { lang, setLang, c: getContent(lang) };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
