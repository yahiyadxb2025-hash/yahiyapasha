"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "@/components/ui/Icons";
import { OrnamentDivider, GeometricPattern } from "@/components/ui/Ornaments";
import { ursActivities } from "@/data/ursActivities";

export function UrsTimeline() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Draw the central gold line as the user scrolls.
      gsap.fromTo(
        ".urs-tl-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: ".urs-tl-track",
            start: "top 70%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );

      // Reveal each item; badge scales in; card glows when active.
      gsap.utils.toArray(".urs-tl-item").forEach((item) => {
        const card = item.querySelector(".urs-tl-card");
        const badge = item.querySelector(".urs-tl-badge");
        const fromX = item.classList.contains("is-left") ? -60 : 60;

        gsap.from(card, {
          x: fromX,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 82%" },
        });
        gsap.from(badge, {
          scale: 0,
          opacity: 0,
          duration: 0.6,
          ease: "back.out(2)",
          scrollTrigger: { trigger: item, start: "top 82%" },
        });

        ScrollTrigger.create({
          trigger: item,
          start: "top 60%",
          end: "bottom 50%",
          onToggle: (self) => card.classList.toggle("is-active", self.isActive),
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="schedule"
      ref={root}
      className="relative scroll-mt-24 overflow-hidden bg-emerald-950 py-20 text-ivory sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <GeometricPattern opacity={0.05} />
      </div>

      <div className="container-shrine relative">
        <div className="text-center">
          <span className="eyebrow">Event Schedule</span>
          <h2 className="heading-display mt-4 text-3xl text-ivory sm:text-5xl">
            Daily Activities
          </h2>
          <OrnamentDivider className="mt-6" />
          <p className="mx-auto mt-6 max-w-2xl text-ivory/70">
            A day-by-day programme of remembrance, teachings, and devotion
            throughout the blessed days of the Urs Shareef.
          </p>
        </div>

        {/* Timeline */}
        <div className="urs-tl-track relative mx-auto mt-16 max-w-4xl">
          {/* Track + animated line */}
          <span className="absolute left-[19px] top-0 h-full w-px bg-gold-500/15 sm:left-1/2 sm:-translate-x-1/2" />
          <span className="urs-tl-line absolute left-[19px] top-0 h-full w-px bg-gradient-to-b from-gold-300 via-gold-500 to-gold-300 sm:left-1/2 sm:-translate-x-1/2" />

          <ul className="space-y-10">
            {ursActivities.map((a, i) => {
              const left = i % 2 === 0;
              return (
                <li
                  key={a.day}
                  className={`urs-tl-item relative ${left ? "is-left" : "is-right"}`}
                >
                  {/* Node + day badge */}
                  <span className="absolute left-0 top-0 z-10 sm:left-1/2 sm:-translate-x-1/2">
                    <span className="urs-tl-badge grid h-10 w-10 place-items-center rounded-full border border-gold-400/60 bg-emerald-900 text-gold-300 shadow-gold">
                      <Icon name={a.icon} size={18} />
                    </span>
                  </span>

                  {/* Card */}
                  <div
                    className={`pl-16 sm:w-1/2 sm:pl-0 ${
                      left ? "sm:pr-14 sm:text-right" : "sm:ml-auto sm:pl-14"
                    }`}
                  >
                    <div className="urs-tl-card rounded-2xl border border-gold-500/20 bg-white/5 p-6 backdrop-blur-sm transition-shadow duration-500">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full bg-gold-gradient px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink ${
                          left ? "sm:flex-row-reverse" : ""
                        }`}
                      >
                        {a.day}
                      </span>
                      <h3 className="heading-display mt-3 text-xl text-ivory">
                        {a.title}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-gold-300">
                        {a.time}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ivory/70">
                        {a.description}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
