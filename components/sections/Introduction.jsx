"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icons";
import { ArchFrame, OrnamentDivider } from "@/components/ui/Ornaments";

export function Introduction() {
  const { c } = useLanguage();
  const i = c.intro;

  return (
    <section className="relative bg-emerald-50/60 py-20 sm:py-28">
      <div className="container-shrine grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Portrait */}
        <Reveal className="mx-auto w-full max-w-sm">
          <ArchFrame className="aspect-[3/4]">
            <Portrait label={i.portrait} />
          </ArchFrame>
        </Reveal>

        {/* Editorial copy */}
        <div>
          <Reveal>
            <span className="eyebrow">{i.eyebrow}</span>
            <h2 className="heading-display mt-4 text-3xl text-emerald-900 sm:text-4xl lg:text-[2.75rem]">
              {i.title}
            </h2>
            <OrnamentDivider className="mt-6 justify-start [&>span]:!w-12" />
          </Reveal>

          <div className="mt-6 space-y-5">
            {i.body.map((para, idx) => (
              <Reveal key={idx} delay={0.1 + idx * 0.1}>
                <p className="text-base leading-relaxed text-emerald-800/85 sm:text-lg">
                  {para}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <blockquote className="mt-8 border-l-2 border-gold-500 pl-5">
              <p className="font-serif text-xl italic leading-relaxed text-emerald-900 sm:text-2xl">
                “{i.quote}”
              </p>
            </blockquote>
          </Reveal>

          <Reveal delay={0.4}>
            <Link href={i.cta.href} className="btn-emerald mt-8">
              {i.cta.label}
              <Icon name="arrow-right" size={16} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// Reusable ornamental portrait placeholder (no external image needed).
export function Portrait({ label = "Portrait" }) {
  return (
    <div className="relative h-full w-full bg-gradient-to-b from-emerald-700 via-emerald-800 to-emerald-950">
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_35%,rgba(201,162,39,0.28),transparent)]" />
      <div className="absolute inset-0 grid place-items-center">
        <svg width="120" height="150" viewBox="0 0 120 150" fill="none" aria-hidden="true">
          <circle cx="60" cy="50" r="26" stroke="#e3c879" strokeWidth="1.5" opacity="0.8" />
          <path
            d="M18 140c0-26 19-46 42-46s42 20 42 46"
            stroke="#e3c879"
            strokeWidth="1.5"
            opacity="0.8"
          />
          <path d="M60 8l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" fill="#e3c879" opacity="0.9" />
        </svg>
      </div>
      <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-gold-200/70">
        {label}
      </span>
    </div>
  );
}
