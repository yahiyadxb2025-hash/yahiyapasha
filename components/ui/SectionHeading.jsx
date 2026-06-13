"use client";

import { Reveal } from "./Reveal";
import { OrnamentDivider } from "./Ornaments";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "dark", // "dark" text on light bg, "light" text on dark bg
  align = "center",
  divider = true,
}) {
  const isLight = tone === "light";
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <Reveal className={`flex flex-col ${alignment}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      {title && (
        <h2
          className={`heading-display mt-4 text-3xl sm:text-4xl lg:text-5xl ${
            isLight ? "text-ivory" : "text-emerald-900"
          }`}
        >
          {title}
        </h2>
      )}
      {divider && (
        <OrnamentDivider
          className={`mt-6 ${align === "center" ? "" : "self-start"}`}
          tone={isLight ? "gold" : "gold"}
        />
      )}
      {intro && (
        <p
          className={`mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${
            isLight ? "text-ivory/75" : "text-emerald-800/80"
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
