"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "@/components/ui/Icons";
import { OrnamentDivider, GeometricPattern } from "@/components/ui/Ornaments";
import { ursHighlights } from "@/data/ursActivities";

export function UrsHighlights() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".urs-hl-card", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: "top 78%" },
      });

      // Subtle drift on the background pattern.
      gsap.to(".urs-hl-pattern", {
        backgroundPosition: "120px 120px",
        duration: 30,
        ease: "none",
        repeat: -1,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="urs-hl-pattern pointer-events-none absolute inset-0 texture-paper" />
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 opacity-50">
        <GeometricPattern opacity={0.08} />
      </div>

      <div className="container-shrine relative">
        <div className="text-center">
          <span className="eyebrow">Spiritual Highlights</span>
          <h2 className="heading-display mt-4 text-3xl text-emerald-900 sm:text-4xl">
            Moments of Devotion
          </h2>
          <OrnamentDivider className="mt-6" />
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ursHighlights.map((h) => (
            <article
              key={h.title}
              className="urs-hl-card group rounded-2xl border border-gold-500/20 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:rotate-[-1deg] hover:shadow-gold"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-800 text-gold-300 transition-colors duration-300 group-hover:bg-gold-gradient group-hover:text-ink">
                <Icon name={h.icon} size={26} />
              </span>
              <h3 className="heading-display mt-5 text-xl text-emerald-900">
                {h.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-800/75">
                {h.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
