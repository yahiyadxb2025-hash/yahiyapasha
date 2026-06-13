"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { MobileMenu } from "./MobileMenu";
import { Icon, Social } from "./ui/Icons";

const socials = [
  { name: "facebook", href: "#" },
  { name: "instagram", href: "#" },
  { name: "youtube", href: "#" },
  { name: "whatsapp", href: "#" },
];

export function Header() {
  const { c } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const solid = scrolled || open;
  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "border-b border-gold-500/20 bg-emerald-950/85 backdrop-blur-xl shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="container-shrine">
        <div className="flex h-[72px] items-center justify-between gap-4 py-3">
          {/* Brand */}
          <Link href="/" className="group flex shrink-0 items-center gap-3">
            <Brandmark />
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg font-semibold tracking-wide text-ivory xl:text-xl">
                Yahiyapasha
                <span className="text-gold-400">.com</span>
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.2em] text-gold-300/80 xl:block">
                {c.meta.subtitle}
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 lg:flex">
            {c.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? "text-gold-300"
                    : "text-ivory/80 hover:text-gold-200"
                }`}
              >
                {item.label}
                {isActive(item.href) && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-3 -bottom-0.5 h-px bg-gold-gradient"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Right cluster */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-3 text-ivory/70 xl:flex">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="transition-colors hover:text-gold-300"
                >
                  <Social name={s.name} />
                </a>
              ))}
            </div>

            <button
              aria-label="Search"
              className="rounded-full border border-gold-500/30 p-2 text-ivory/80 transition hover:border-gold-400 hover:text-gold-200"
            >
              <Icon name="search" size={18} />
            </button>

            {/* Mobile menu toggle */}
            <button
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="rounded-full border border-gold-500/30 p-2 text-ivory lg:hidden"
            >
              <Icon name={open ? "close" : "menu"} size={20} />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}

function Brandmark() {
  return (
    <span className="relative grid h-10 w-10 place-items-center rounded-full border border-gold-400/50 bg-emerald-900/40">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2Z"
          stroke="#e3c879"
          strokeWidth="1.2"
        />
        <circle cx="12" cy="11" r="1.6" fill="#e3c879" />
      </svg>
    </span>
  );
}
