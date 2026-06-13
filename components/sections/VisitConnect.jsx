"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, Social } from "@/components/ui/Icons";
import { GeometricPattern } from "@/components/ui/Ornaments";

export function VisitConnect() {
  const { c } = useLanguage();
  const v = c.visit;

  const rows = [
    { icon: "pin", ...v.location },
    { icon: "mail", ...v.email },
    { icon: "phone", ...v.phone },
    { icon: "clock", ...v.hours },
  ];

  return (
    <section className="relative bg-ivory py-20 sm:py-28 texture-paper">
      <div className="container-shrine">
        <SectionHeading eyebrow={v.eyebrow} title={v.title} intro={v.intro} />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Contact card */}
          <Reveal>
            <div className="h-full rounded-3xl border border-gold-500/20 bg-white p-8 shadow-soft sm:p-10">
              <ul className="space-y-6">
                {rows.map((row) => (
                  <li key={row.label} className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-800 text-gold-300">
                      <Icon name={row.icon} size={20} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-gold-600">
                        {row.label}
                      </p>
                      <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-emerald-900">
                        {row.value}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#" className="btn-emerald">
                  <Social name="whatsapp" className="h-4 w-4" />
                  {v.whatsappCta}
                </a>
                <a href={`mailto:${v.email.value}`} className="btn-ghost !text-emerald-900 !border-gold-500/50">
                  <Icon name="mail" size={16} />
                  {v.emailCta}
                </a>
              </div>
            </div>
          </Reveal>

          {/* Map placeholder */}
          <Reveal delay={0.1}>
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-3xl border border-gold-500/20 bg-emerald-950">
              <GeometricPattern opacity={0.08} className="absolute inset-0" />
              <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_40%,rgba(201,162,39,0.18),transparent)]" />
              {/* Stylised map lines */}
              <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 400 320" fill="none" aria-hidden="true">
                <path d="M0 90h400M0 200h400M120 0v320M280 0v320" stroke="#c9a227" strokeWidth="0.6" />
                <path d="M0 40C120 80 280 30 400 70M0 260c140-40 260 20 400-20" stroke="#c9a227" strokeWidth="0.8" opacity="0.6" />
              </svg>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold-gradient text-ink shadow-gold">
                  <Icon name="pin" size={26} />
                </span>
                <p className="mt-4 font-display text-lg text-ivory">
                  Dargah & Repository
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.25em] text-gold-300/80">
                  Map preview
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
