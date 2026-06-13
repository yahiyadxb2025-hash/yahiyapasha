"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { Social } from "./ui/Icons";
import { GeometricPattern, OrnamentDivider } from "./ui/Ornaments";

const socials = ["facebook", "instagram", "youtube", "whatsapp", "twitter"];

export function Footer() {
  const { c } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-emerald-950 text-ivory">
      <div className="pointer-events-none absolute inset-0">
        <GeometricPattern opacity={0.05} />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #c9a227, transparent)" }}
      />

      <div className="container-shrine relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand block */}
          <div>
            <Link href="/" className="font-display text-2xl font-semibold">
              Yahiyapasha<span className="text-gold-400">.com</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/65">
              {c.footer.about}
            </p>
            <div className="mt-6 flex items-center gap-4 text-ivory/70">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="grid h-9 w-9 place-items-center rounded-full border border-gold-500/25 transition hover:border-gold-400 hover:text-gold-300"
                >
                  <Social name={s} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {c.footer.columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-base font-semibold text-gold-300">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-ivory/65 transition hover:text-gold-200"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <OrnamentDivider className="mt-14" tone="gold" />

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-center text-xs text-ivory/55 sm:flex-row sm:text-left">
          <p>
            © {year} Yahiyapasha.com — {c.footer.rights}
          </p>
          <p className="font-serif italic text-gold-300/80">{c.footer.madeWith}</p>
        </div>
      </div>
    </footer>
  );
}
