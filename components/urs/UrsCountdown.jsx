"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OrnamentDivider } from "@/components/ui/Ornaments";
import { ursDate } from "@/data/ursActivities";

const ZERO = { days: 0, hours: 0, minutes: 0, seconds: 0 };

function diff(target) {
  const ms = new Date(target).getTime() - Date.now();
  if (isNaN(ms) || ms <= 0) return ZERO;
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

export function UrsCountdown() {
  const root = useRef(null);
  // Start at zero so server & first client render match (no hydration error).
  const [t, setT] = useState(ZERO);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setT(diff(ursDate));
    const id = setInterval(() => setT(diff(ursDate)), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".urs-count-card", {
        y: 40,
        opacity: 0,
        scale: 0.9,
        duration: 0.7,
        ease: "back.out(1.6)",
        stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const units = [
    { label: "Days", value: t.days },
    { label: "Hours", value: t.hours },
    { label: "Minutes", value: t.minutes },
    { label: "Seconds", value: t.seconds },
  ];

  return (
    <section ref={root} className="relative overflow-hidden bg-emerald-950 py-20 text-ivory sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_0%,rgba(201,162,39,0.12),transparent)]" />
      <div className="container-shrine relative text-center">
        <span className="eyebrow">Counting the Days</span>
        <h2 className="heading-display mt-4 text-3xl text-ivory sm:text-4xl">
          Until the 75th Urs Shareef
        </h2>
        <OrnamentDivider className="mt-6" />

        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {units.map((u) => (
            <div
              key={u.label}
              className="urs-count-card relative rounded-2xl border border-gold-500/25 bg-white/5 p-5 backdrop-blur-md sm:p-7"
            >
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(60%_60%_at_50%_30%,rgba(201,162,39,0.15),transparent)]" />
              <span className="relative block font-display text-4xl font-semibold text-gold-gradient sm:text-6xl">
                {mounted ? String(u.value).padStart(2, "0") : "00"}
              </span>
              <span className="relative mt-2 block text-xs uppercase tracking-[0.25em] text-ivory/65">
                {u.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
