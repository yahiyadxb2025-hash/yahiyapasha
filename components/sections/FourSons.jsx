"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icons";
import { CornerOrnament } from "@/components/ui/Ornaments";
import { sons } from "@/lib/data";

export function FourSons() {
  const { c } = useLanguage();
  const s = c.sonsSection;

  return (
    <section id="sons" className="relative bg-emerald-50/60 py-20 sm:py-28">
      <div className="container-shrine">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} intro={s.intro} />

        <StaggerGroup
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.15}
        >
          {sons.map((son) => (
            <StaggerItem key={son.slug}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-gold-500/20 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-gold">
                <CornerOrnament className="absolute right-2 top-2 z-20 rotate-90 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Portrait */}
                <div className="relative aspect-[4/5] overflow-hidden bg-emerald-900">
                  <div className="absolute inset-0 bg-gradient-to-b from-emerald-700 to-emerald-950 transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_35%,rgba(201,162,39,0.25),transparent)]" />
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="font-display text-5xl text-gold-200/90">
                      {son.initials}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-emerald-950 to-transparent" />
                </div>

                <div className="p-6">
                  <h3 className="heading-display text-lg leading-snug text-emerald-900">
                    {son.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-gold-600">
                    {son.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-emerald-800/75">
                    {son.note}
                  </p>
                  <Link
                    href={`/sons/${son.slug}`}
                    className="link-underline mt-4"
                  >
                    {c.common.viewProfile}
                    <Icon name="arrow-right" size={14} />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
