"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icons";
import { books } from "@/lib/data";

export function WorksTeachings() {
  const { c } = useLanguage();
  const w = c.works;

  return (
    <section className="relative bg-emerald-50/60 py-20 sm:py-28">
      <div className="container-shrine">
        <SectionHeading eyebrow={w.eyebrow} title={w.title} intro={w.intro} />

        <StaggerGroup className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {books.map((book) => (
            <StaggerItem key={book.title}>
              <BookCard book={book} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal delay={0.2} className="mt-12 text-center">
          <Link href={w.cta.href} className="btn-gold">
            {w.cta.label}
            <Icon name="arrow-right" size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function BookCard({ book }) {
  return (
    <article className="group [perspective:1200px]">
      <div className="relative transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(-8deg)_rotateX(3deg)]">
        {/* Cover */}
        <div
          className={`relative aspect-[3/4] overflow-hidden rounded-r-lg rounded-l-sm bg-gradient-to-br ${book.accent} shadow-soft`}
        >
          {/* Spine */}
          <span className="absolute inset-y-0 left-0 w-2 bg-black/30" />
          <span className="absolute inset-y-0 left-2 w-px bg-gold-400/40" />
          <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_30%,rgba(201,162,39,0.18),transparent)]" />

          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" className="text-gold-300">
              <path d="M12 3l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 3Z" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <span className="mt-4 h-px w-10 bg-gold-400/50" />
            <h3 className="mt-4 font-display text-lg leading-snug text-ivory">
              {book.title}
            </h3>
            <p className="mt-1 font-serif text-sm italic text-gold-200/80">
              {book.subtitle}
            </p>
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-emerald-800/75">
        {book.description}
      </p>
    </article>
  );
}
