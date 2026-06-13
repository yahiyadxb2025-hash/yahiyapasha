"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { Social } from "./ui/Icons";

const socials = ["facebook", "instagram", "youtube", "whatsapp"];

export function MobileMenu({ open, onClose }) {
  const { c } = useLanguage();
  const pathname = usePathname();

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Lock body scroll while open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="border-t border-gold-500/15 bg-emerald-950/95 backdrop-blur-xl lg:hidden"
        >
          <div className="container-shrine flex max-h-[calc(100svh-72px)] flex-col gap-6 overflow-y-auto py-6">
            <nav className="flex flex-col">
              {c.nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`block border-b border-gold-500/10 py-3 text-base font-medium ${
                      isActive(item.href) ? "text-gold-300" : "text-ivory/85"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="flex items-center gap-5 text-ivory/75">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="transition-colors hover:text-gold-300"
                >
                  <Social name={s} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
