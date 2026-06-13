"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icons";
import { CornerOrnament, GeometricPattern } from "@/components/ui/Ornaments";

export function Spotlight() {
  const { c } = useLanguage();
  const s = c.spotlight;

  return (
    <section className="relative bg-ivory py-20 sm:py-28 texture-paper">
      <div className="container-shrine">
        <Reveal className="text-center">
          <span className="eyebrow">{s.eyebrow}</span>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="group relative mx-auto mt-8 grid overflow-hidden rounded-3xl border border-gold-500/25 bg-white shadow-soft lg:grid-cols-2">
            <CornerOrnament className="absolute left-3 top-3 z-20" />
            <CornerOrnament className="absolute right-3 top-3 z-20 rotate-90" />

            {/* Poster side */}
            <div className="relative min-h-[300px] overflow-hidden bg-emerald-950 lg:min-h-[440px]">
              <div className="absolute inset-0 bg-emerald-veil" />
              <GeometricPattern opacity={0.12} className="absolute inset-0" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_40%,rgba(201,162,39,0.22),transparent)]" />
              {/* Parallax poster text */}
              <motion.div
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"
              >
                <span className="featured-badge mb-6">{s.badge}</span>
                <p className="heading-display text-4xl text-ivory sm:text-5xl">
                  {s.poster.split("\n").map((l, i) => (
                    <span key={i} className="block text-gold-gradient">
                      {l}
                    </span>
                  ))}
                </p>
              </motion.div>
            </div>

            {/* Content side */}
            <div className="flex flex-col justify-center gap-6 p-8 sm:p-12">
              <h2 className="heading-display text-3xl text-emerald-900 sm:text-4xl">
                {s.title}
              </h2>
              <p className="text-base leading-relaxed text-emerald-800/80">
                {s.summary}
              </p>
              <ul className="flex flex-col gap-3">
                {s.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-3 text-sm text-emerald-800"
                  >
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-gradient text-ink">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 12l5 5 9-11"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div>
                <Link href={s.cta.href} className="btn-emerald mt-2">
                  {s.cta.label}
                  <Icon name="arrow-right" size={16} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
