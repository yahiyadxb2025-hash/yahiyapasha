"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icons";
import { GeometricPattern } from "@/components/ui/Ornaments";

export function MissionToday() {
  const { c } = useLanguage();
  const m = c.mission;

  return (
    <section className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 texture-paper" />
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 opacity-50">
        <GeometricPattern opacity={0.08} />
      </div>

      <div className="container-shrine relative">
        <SectionHeading eyebrow={m.eyebrow} title={m.title} intro={m.intro} />

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {m.items.map((item) => (
            <StaggerItem key={item.title}>
              <div className="group flex h-full items-start gap-4 rounded-2xl border border-gold-500/15 bg-white/80 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-soft">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-800 text-gold-300 transition-colors duration-300 group-hover:bg-gold-gradient group-hover:text-ink">
                  <Icon name={item.icon} size={22} />
                </span>
                <div>
                  <h3 className="heading-display text-lg text-emerald-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-emerald-800/75">
                    {item.text}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
