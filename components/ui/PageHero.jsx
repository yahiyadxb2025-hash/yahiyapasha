"use client";

import { motion } from "framer-motion";
import { GeometricPattern, OrnamentDivider } from "./Ornaments";

// Shared immersive header for inner pages — keeps the shrine atmosphere
// consistent and lets the sticky header sit transparent over a dark band.
export function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="relative flex min-h-[52vh] items-center justify-center overflow-hidden bg-shrine pt-28 pb-16 text-center">
      <div className="absolute inset-0 animate-slow-zoom">
        <GeometricPattern opacity={0.07} className="absolute inset-0" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_30%,rgba(201,162,39,0.14),transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-ivory" />

      <div className="container-shrine relative z-10">
        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="featured-badge"
          >
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="heading-display mx-auto mt-6 max-w-3xl text-balance text-4xl text-ivory sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>
        <OrnamentDivider className="mt-7" />
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mx-auto mt-6 max-w-2xl text-balance font-serif text-lg leading-relaxed text-ivory/80 sm:text-xl"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
