"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import { Icon } from "@/components/ui/Icons";
import { GeometricPattern } from "@/components/ui/Ornaments";

// A few deterministic positions so the dust motes don't reflow on re-render.
const motes = [
  { left: "12%", top: "30%", d: 0, s: 5 },
  { left: "22%", top: "65%", d: 1.2, s: 7 },
  { left: "38%", top: "20%", d: 0.6, s: 6 },
  { left: "55%", top: "72%", d: 2, s: 8 },
  { left: "68%", top: "28%", d: 1.5, s: 6 },
  { left: "80%", top: "58%", d: 0.3, s: 7 },
  { left: "88%", top: "38%", d: 2.4, s: 5 },
  { left: "46%", top: "48%", d: 1, s: 6 },
];

export function Hero() {
  const { c } = useLanguage();
  const h = c.hero;

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-shrine">
      {/* Slow cinematic zoom backdrop — the Dargah Shareef */}
      <div className="absolute inset-0 animate-slow-zoom">
        <Image
          src="/hero-shrine.jpg"
          alt="The Dargah Shareef of Hazrat Syed Mohammed Yahiya Pasha RH"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <GeometricPattern opacity={0.05} className="absolute inset-0" />
      </div>

      {/* Vignette + gradient overlay (kept rich for text legibility over the photo) */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-950/60 via-emerald-950/40 to-emerald-950/92" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_35%,rgba(3,19,14,0.78)_100%)]" />

      {/* Floating light dust */}
      <div className="pointer-events-none absolute inset-0">
        {motes.map((m, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-gold-300/70 blur-[1px]"
            style={{ left: m.left, top: m.top, width: m.s, height: m.s }}
            animate={{ y: [0, -22, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{
              duration: 6 + m.s,
              delay: m.d,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container-shrine relative z-10 flex flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="featured-badge"
        >
          {h.eyebrow}
        </motion.span>

        {/* Gold ornamental frame around the headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-8 px-6 py-8 sm:px-12 sm:py-10"
        >
          <FrameCorners />
          <h1 className="heading-display text-balance text-4xl text-ivory sm:text-6xl lg:text-7xl">
            {h.title.split("\n").map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 max-w-2xl text-balance font-serif text-lg leading-relaxed text-ivory/80 sm:text-xl"
        >
          {h.statement}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          {h.ctas.map((cta) => (
            <Link
              key={cta.href}
              href={cta.href}
              className={cta.variant === "gold" ? "btn-gold" : "btn-ghost"}
            >
              {cta.label}
              {cta.variant === "gold" && <Icon name="arrow-right" size={16} />}
            </Link>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-ivory/60"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">{h.scroll}</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon name="chevron-down" size={20} />
        </motion.span>
      </motion.div>
    </section>
  );
}

function FrameCorners() {
  const corner = "absolute h-8 w-8 border-gold-400/70";
  return (
    <>
      <span className={`${corner} left-0 top-0 border-l-2 border-t-2 rounded-tl-lg`} />
      <span className={`${corner} right-0 top-0 border-r-2 border-t-2 rounded-tr-lg`} />
      <span className={`${corner} bottom-0 left-0 border-b-2 border-l-2 rounded-bl-lg`} />
      <span className={`${corner} bottom-0 right-0 border-b-2 border-r-2 rounded-br-lg`} />
    </>
  );
}
