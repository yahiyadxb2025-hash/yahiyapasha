"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { Icon } from "./ui/Icons";

// Floating, WhatsApp-style language button.
// One tap/click toggles English ↔ Roman Urdu — no dropdown, no menu.
export function FloatingLanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const isEn = lang === "en";
  const tooltip = isEn ? "Switch to Roman Urdu" : "Switch to English";

  const toggleLanguage = () => {
    const next = isEn ? "ur" : "en";
    setLang(next);
    // Brief confirmation toast.
    setToast(next === "en" ? "English Selected" : "Roman Urdu Selected");
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 1200);
  };

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  return (
    <div className="fixed bottom-[85px] right-[18px] z-50 sm:bottom-[90px] sm:right-6">
      <div className="group relative flex items-center justify-end">
        {/* Desktop hover tooltip */}
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-gold-400/40 bg-emerald-950/85 px-3.5 py-2 text-xs font-semibold text-gold-200 opacity-0 shadow-soft backdrop-blur-md transition-all duration-300 group-hover:opacity-100 sm:block">
          {tooltip}
        </span>

        {/* Confirmation toast (above the icon) */}
        <AnimatePresence>
          {toast && (
            <motion.span
              key={toast}
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="pointer-events-none absolute bottom-full right-0 mb-3 whitespace-nowrap rounded-xl border border-gold-400/50 bg-emerald-950/85 px-3.5 py-2 text-xs font-semibold text-gold-300 shadow-gold backdrop-blur-md"
            >
              {toast}
            </motion.span>
          )}
        </AnimatePresence>

        {/* Pulsing halo */}
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-gold-500/30"
          animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        />

        {/* The button */}
        <motion.button
          type="button"
          onClick={toggleLanguage}
          aria-label={tooltip}
          title={tooltip}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          className="relative grid h-14 w-14 place-items-center rounded-full border border-gold-400/60 bg-emerald-900 text-gold-300 shadow-[0_10px_30px_-8px_rgba(201,162,39,0.6)] transition-colors hover:border-gold-300 hover:text-gold-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          {/* Icon rotates/changes on switch */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={lang}
              initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="grid place-items-center"
            >
              <Icon name="globe" size={24} />
            </motion.span>
          </AnimatePresence>

          {/* Current language code badge */}
          <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-gold-gradient text-[9px] font-bold text-ink shadow">
            {isEn ? "EN" : "UR"}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
