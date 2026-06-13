"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icons";
import { GeometricPattern } from "@/components/ui/Ornaments";

export function Legacy() {
  const { c } = useLanguage();
  const l = c.legacy;

  return (
    <section className="relative overflow-hidden bg-emerald-950 py-20 text-ivory sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <GeometricPattern opacity={0.06} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(201,162,39,0.12),transparent)]" />

      <div className="container-shrine relative">
        <SectionHeading
          eyebrow={l.eyebrow}
          title={l.title}
          intro={l.intro}
          tone="light"
        />

        {/* Timeline */}
        <div className="relative mx-auto mt-16 max-w-3xl">
          {/* Animated vertical gold line */}
          <motion.span
            className="absolute left-[18px] top-2 w-px origin-top bg-gradient-to-b from-gold-300 via-gold-500 to-transparent sm:left-1/2"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            style={{ height: "100%" }}
          />

          <ul className="space-y-10">
            {l.timeline.map((node, i) => (
              <Reveal
                as="li"
                key={node.title}
                delay={i * 0.12}
                className={`relative pl-12 sm:w-1/2 sm:pl-0 ${
                  i % 2 === 0
                    ? "sm:ml-0 sm:pr-12 sm:text-right"
                    : "sm:ml-auto sm:pl-12"
                }`}
              >
                {/* Node dot */}
                <span
                  className={`absolute top-1.5 grid h-9 w-9 place-items-center rounded-full border border-gold-400/60 bg-emerald-900 text-gold-300 left-0 ${
                    i % 2 === 0
                      ? "sm:left-auto sm:-right-[18px]"
                      : "sm:-left-[18px]"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-gold-gradient" />
                </span>
                <span className="eyebrow text-gold-300">{node.year}</span>
                <h3 className="heading-display mt-2 text-xl text-ivory">
                  {node.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/70">
                  {node.text}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={0.2} className="mt-14 text-center">
          <Link href={l.cta.href} className="btn-gold">
            {l.cta.label}
            <Icon name="arrow-right" size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
