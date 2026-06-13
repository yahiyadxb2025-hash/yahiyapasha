"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "@/components/ui/Icons";
import { CornerOrnament, GeometricPattern } from "@/components/ui/Ornaments";
import { ursEvent } from "@/data/ursActivities";

export function UrsPosterSection() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".urs-poster-card", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });

      // Poster parallax on scroll.
      gsap.to(".urs-poster-art", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="details"
      ref={root}
      className="relative scroll-mt-24 bg-emerald-950 py-20 text-ivory sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <GeometricPattern opacity={0.05} />
      </div>

      <div className="container-shrine relative">
        <div className="urs-poster-card relative grid overflow-hidden rounded-3xl border border-gold-500/25 bg-emerald-900/40 shadow-soft backdrop-blur-sm lg:grid-cols-2">
          <CornerOrnament className="absolute left-3 top-3 z-20" />
          <CornerOrnament className="absolute right-3 top-3 z-20 rotate-90" />

          {/* Poster */}
          <div className="relative min-h-[340px] overflow-hidden lg:min-h-[480px]">
            <div className="urs-poster-art absolute inset-[-12%] bg-gradient-to-br from-emerald-700 via-emerald-900 to-ink">
              <GeometricPattern opacity={0.14} className="absolute inset-0" />
              <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_40%,rgba(201,162,39,0.28),transparent)]" />
              <div className="absolute inset-0 grid place-items-center p-8 text-center">
                <div>
                  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" className="mx-auto text-gold-300">
                    <path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2Z" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                  <p className="heading-display mt-5 text-4xl text-gold-gradient sm:text-5xl">
                    75th
                  </p>
                  <p className="heading-display text-2xl text-ivory sm:text-3xl">
                    Urs Shareef
                  </p>
                  <span className="mt-4 inline-block text-[10px] uppercase tracking-[0.3em] text-gold-200/70">
                    Event Poster
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center gap-5 p-8 sm:p-12">
            <span className="featured-badge w-fit">{ursEvent.badge}</span>
            <h2 className="heading-display text-3xl text-ivory sm:text-4xl">
              A Sacred Annual Gathering
            </h2>
            <p className="leading-relaxed text-ivory/75">{ursEvent.intro}</p>

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoPill icon="clock" label="Date" value={ursEvent.dateLabel} />
              <InfoPill icon="pin" label="Location" value={ursEvent.locationLabel} />
            </div>

            <div className="mt-2 flex flex-wrap gap-3">
              <a href="#schedule" className="btn-gold">
                <Icon name="archive" size={16} />
                Download Poster
              </a>
              <a href="#final" className="btn-ghost">
                <Icon name="arrow-right" size={16} />
                Share Event
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoPill({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gold-500/20 bg-white/5 p-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-emerald-800 text-gold-300">
        <Icon name={icon} size={18} />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-gold-400">{label}</p>
        <p className="mt-0.5 text-sm text-ivory/85">{value}</p>
      </div>
    </div>
  );
}
