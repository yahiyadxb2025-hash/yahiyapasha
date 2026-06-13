"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon, Social } from "@/components/ui/Icons";
import { OrnamentDivider, GeometricPattern } from "@/components/ui/Ornaments";
import { ursVisitorInfo } from "@/data/ursActivities";

export function UrsVisitorInfo() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".urs-visit-col", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const rows = [
    { icon: "pin", label: "Location", value: ursVisitorInfo.location },
    { icon: "clock", label: "Timings", value: ursVisitorInfo.timings },
    { icon: "compass", label: "Parking", value: ursVisitorInfo.parking },
    { icon: "users", label: "Family Seating", value: ursVisitorInfo.seating },
    { icon: "phone", label: "Contact", value: ursVisitorInfo.contact },
  ];

  return (
    <section ref={root} className="relative overflow-hidden bg-emerald-950 py-20 text-ivory sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_0%,rgba(201,162,39,0.1),transparent)]" />

      <div className="container-shrine relative">
        <div className="text-center">
          <span className="eyebrow">Visitor Information</span>
          <h2 className="heading-display mt-4 text-3xl text-ivory sm:text-4xl">
            Plan Your Visit
          </h2>
          <OrnamentDivider className="mt-6" />
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Info card */}
          <div className="urs-visit-col rounded-3xl border border-gold-500/20 bg-white/5 p-8 backdrop-blur-sm sm:p-10">
            <ul className="space-y-6">
              {rows.map((r) => (
                <li key={r.label} className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-800 text-gold-300">
                    <Icon name={r.icon} size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gold-400">
                      {r.label}
                    </p>
                    <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-ivory/85">
                      {r.value}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#" className="btn-gold">
                <Icon name="pin" size={16} />
                Get Directions
              </a>
              <a href="#" className="btn-ghost">
                <Social name="whatsapp" className="h-4 w-4" />
                Contact on WhatsApp
              </a>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="urs-visit-col relative min-h-[340px] overflow-hidden rounded-3xl border border-gold-500/20 bg-emerald-900/40">
            <GeometricPattern opacity={0.08} className="absolute inset-0" />
            <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_40%,rgba(201,162,39,0.18),transparent)]" />
            <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 400 340" fill="none" aria-hidden="true">
              <path d="M0 100h400M0 220h400M130 0v340M270 0v340" stroke="#c9a227" strokeWidth="0.6" />
              <path d="M0 50C120 90 280 40 400 80M0 280c140-40 260 20 400-20" stroke="#c9a227" strokeWidth="0.8" opacity="0.6" />
            </svg>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold-gradient text-ink shadow-gold">
                <Icon name="pin" size={26} />
              </span>
              <p className="mt-4 font-display text-lg text-ivory">Dargah Shareef</p>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-gold-300/80">
                Map preview
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
