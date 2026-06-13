"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icons";

export function Teachings() {
  const { c } = useLanguage();
  const t = c.teachings;

  return (
    <section className="relative bg-ivory py-20 sm:py-28 texture-paper">
      <div className="container-shrine">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} intro={t.intro} />

        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item) => (
            <StaggerItem key={item.title}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-gold-500/20 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-gold">
                <span
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(201,162,39,0.55)" }}
                />
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-800 text-gold-300 transition-colors duration-300 group-hover:bg-gold-gradient group-hover:text-ink">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3 className="heading-display mt-5 text-xl text-emerald-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-emerald-800/75">
                  {item.excerpt}
                </p>
                <Link href={c.teachings.cta.href} className="link-underline mt-5">
                  {c.common.readMore}
                  <Icon name="arrow-right" size={14} />
                </Link>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal delay={0.2} className="mt-12 text-center">
          <Link href={t.cta.href} className="btn-gold">
            {t.cta.label}
            <Icon name="arrow-right" size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
