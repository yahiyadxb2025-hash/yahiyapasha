"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "@/components/ui/Icons";
import { OrnamentDivider } from "@/components/ui/Ornaments";
import { ursGallery } from "@/data/ursActivities";

export function UrsGallery() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Mask reveal — each tile wipes open from the bottom.
      gsap.utils.toArray(".urs-gal-tile").forEach((tile, i) => {
        gsap.fromTo(
          tile,
          { clipPath: "inset(100% 0% 0% 0%)", y: 30 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            delay: (i % 3) * 0.08,
            scrollTrigger: { trigger: tile, start: "top 88%" },
          }
        );
      });

      // Gentle parallax on the grid.
      gsap.to(".urs-gal-grid", {
        yPercent: -6,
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
    <section ref={root} className="relative overflow-hidden bg-ivory py-20 sm:py-28 texture-paper">
      <div className="container-shrine">
        <div className="text-center">
          <span className="eyebrow">Urs Memories</span>
          <h2 className="heading-display mt-4 text-3xl text-emerald-900 sm:text-4xl">
            Gallery Preview
          </h2>
          <OrnamentDivider className="mt-6" />
        </div>

        <div className="urs-gal-grid mt-14 grid auto-rows-[150px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {ursGallery.map((tile) => (
            <div
              key={tile.title}
              className={`urs-gal-tile group relative overflow-hidden rounded-2xl border border-gold-500/20 transition-colors duration-300 hover:border-gold-400 ${
                tile.span || ""
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${tile.tone}`} />
              <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_40%,rgba(201,162,39,0.18),transparent)]" />
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold-200/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-emerald-950/90 to-transparent p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-sm font-semibold text-ivory">{tile.title}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/media" className="btn-gold">
            View Media Archive
            <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
