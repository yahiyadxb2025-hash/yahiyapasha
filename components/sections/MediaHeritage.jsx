"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icons";
import { gallery } from "@/lib/data";

export function MediaHeritage() {
  const { c } = useLanguage();
  const m = c.media;
  // Tab keys are stable (English) even when labels are translated.
  const keys = Object.keys(gallery);
  const [active, setActive] = useState(keys[0]);
  const activeIndex = keys.indexOf(active);

  return (
    <section className="relative overflow-hidden bg-emerald-950 py-20 text-ivory sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_0%,rgba(201,162,39,0.1),transparent)]" />

      <div className="container-shrine relative">
        <SectionHeading
          eyebrow={m.eyebrow}
          title={m.title}
          intro={m.intro}
          tone="light"
        />

        {/* Tabs */}
        <Reveal className="mt-10 flex flex-wrap justify-center gap-2">
          {keys.map((key, i) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                active === key
                  ? "bg-gold-gradient text-ink shadow"
                  : "border border-gold-500/30 text-ivory/70 hover:text-gold-200"
              }`}
            >
              {m.tabs[i] || key}
            </button>
          ))}
        </Reveal>

        {/* Gallery */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="grid auto-rows-[180px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
            >
              {gallery[active].map((tile, i) => (
                <GalleryTile
                  key={tile.title}
                  tile={tile}
                  isVideo={active === "Videos"}
                  // Make a couple of tiles span for a masonry feel.
                  span={i % 5 === 0 ? "row-span-2" : ""}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal delay={0.15} className="mt-12 text-center">
          <Link href={m.cta.href} className="btn-gold">
            {m.cta.label}
            <Icon name="arrow-right" size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function GalleryTile({ tile, isVideo = false, span = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`group relative overflow-hidden rounded-2xl border border-gold-500/15 ${span}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${tile.tone}`} />
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_40%,rgba(201,162,39,0.18),transparent)]" />

      {/* Mask reveal sweep */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold-200/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

      {isVideo && (
        <span className="absolute inset-0 grid place-items-center text-ivory/80 transition-transform duration-300 group-hover:scale-110">
          <Icon name="play" size={42} />
        </span>
      )}

      {/* Hover overlay with title */}
      <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-emerald-950/90 to-transparent p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <p className="text-sm font-semibold text-ivory">{tile.title}</p>
      </div>
    </motion.div>
  );
}
