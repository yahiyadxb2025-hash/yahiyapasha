"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Icon } from "@/components/ui/Icons";
import { GeometricPattern } from "@/components/ui/Ornaments";
import { ursEvent } from "@/data/ursActivities";

export function UrsHero() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Staggered letter reveal of the title.
      tl.from(".urs-hero-letter", {
        yPercent: 120,
        opacity: 0,
        duration: 1,
        stagger: 0.04,
      })
        .from(".urs-hero-sub", { y: 30, opacity: 0, duration: 0.9 }, "-=0.5")
        .from(".urs-hero-tag", { y: 24, opacity: 0, duration: 0.8 }, "-=0.6")
        .from(".urs-hero-cta", { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 }, "-=0.5")
        .from(".urs-hero-scroll", { opacity: 0, duration: 0.8 }, "-=0.3");

      // Gold frame draw.
      const frame = root.current.querySelector(".urs-frame-path");
      if (frame) {
        const len = frame.getTotalLength();
        gsap.fromTo(
          frame,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut", delay: 0.3 }
        );
      }

      // Slow background zoom.
      gsap.to(".urs-hero-bg", {
        scale: 1.14,
        duration: 22,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });

      // Floating light particles.
      gsap.utils.toArray(".urs-particle").forEach((p, i) => {
        gsap.to(p, {
          y: "random(-30, -70)",
          x: "random(-15, 15)",
          opacity: "random(0.3, 0.9)",
          duration: "random(4, 8)",
          delay: i * 0.3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const letters = ursEvent.title.split("");

  return (
    <section
      ref={root}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-shrine text-center"
    >
      {/* Background */}
      <div className="urs-hero-bg absolute inset-0 will-change-transform">
        <div className="absolute inset-0 bg-shrine" />
        <GeometricPattern opacity={0.08} className="absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_30%,rgba(201,162,39,0.18),transparent)]" />
      </div>

      {/* Overlays */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-950/40 via-transparent to-emerald-950/95" />

      {/* Particles */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="urs-particle absolute rounded-full bg-gold-300/70 blur-[1px]"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              width: 4 + (i % 4),
              height: 4 + (i % 4),
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container-shrine relative z-10">
        <span className="urs-hero-tag featured-badge">{ursEvent.badge}</span>

        {/* Gold ornamental frame + title */}
        <div className="relative mx-auto mt-8 max-w-4xl px-6 py-10 sm:px-12">
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 600 240"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <rect
              className="urs-frame-path"
              x="6"
              y="6"
              width="588"
              height="228"
              rx="14"
              stroke="#c9a227"
              strokeWidth="1.5"
            />
          </svg>

          <h1 className="heading-display overflow-hidden text-balance text-4xl text-ivory sm:text-6xl lg:text-7xl">
            <span className="inline-flex flex-wrap justify-center">
              {letters.map((ch, i) => (
                <span
                  key={i}
                  className="urs-hero-letter inline-block"
                  style={{ whiteSpace: ch === " " ? "pre" : "normal" }}
                >
                  {ch === " " ? " " : ch}
                </span>
              ))}
            </span>
          </h1>
          <p className="urs-hero-sub mt-4 font-serif text-xl italic text-gold-200 sm:text-2xl">
            {ursEvent.honoured}
          </p>
        </div>

        <p className="urs-hero-sub mx-auto mt-6 max-w-2xl text-balance font-serif text-lg leading-relaxed text-ivory/80 sm:text-xl">
          {ursEvent.tagline}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#schedule" className="urs-hero-cta btn-gold">
            View Schedule
            <Icon name="arrow-right" size={16} />
          </a>
          <a href="#details" className="urs-hero-cta btn-ghost">
            Event Details
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="urs-hero-scroll absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-ivory/60">
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="animate-float">
          <Icon name="chevron-down" size={20} />
        </span>
      </div>
    </section>
  );
}
