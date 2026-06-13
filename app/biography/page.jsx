import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ArchFrame, OrnamentDivider } from "@/components/ui/Ornaments";
import { Portrait } from "@/components/sections/Introduction";

export const metadata = {
  title: "Biography",
  description:
    "The life of Hazrat Syed Mohammed Yahiya Pasha RH — birth, spiritual journey, teachings, and enduring legacy.",
};

const journey = [
  {
    period: "Early Life",
    text: "Born into a household of faith and learning, his early years were marked by piety, a love of knowledge, and an inclination toward remembrance of the Divine.",
  },
  {
    period: "Spiritual Formation",
    text: "Under the guidance of his elders and teachers, he devoted himself to the inner sciences, refining the heart through discipline, service, and constant dhikr.",
  },
  {
    period: "Years of Guidance",
    text: "He became a source of counsel and light for countless seekers, leading gatherings, delivering discourses, and nurturing a living tradition of devotion.",
  },
  {
    period: "Enduring Legacy",
    text: "His teachings, gatherings, and the noble lineage of his four sons continue to carry his mission forward to this day.",
  },
];

export default function BiographyPage() {
  return (
    <>
      <PageHero
        eyebrow="The Life"
        title="Hazrat Syed Mohammed Yahiya Pasha RH"
        subtitle="A life devoted to remembrance, service, and the guidance of seeking hearts."
      />

      {/* Intro with portrait */}
      <section className="bg-ivory py-16 sm:py-24 texture-paper">
        <div className="container-shrine grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="mx-auto w-full max-w-sm">
            <ArchFrame className="aspect-[3/4]">
              <Portrait label="Portrait" />
            </ArchFrame>
          </Reveal>
          <div>
            <Reveal>
              <span className="eyebrow">Overview</span>
              <h2 className="heading-display mt-4 text-3xl text-emerald-900 sm:text-4xl">
                A Beacon of Spiritual Guidance
              </h2>
              <OrnamentDivider className="mt-6 justify-start [&>span]:!w-12" />
            </Reveal>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-emerald-800/85 sm:text-lg">
              <Reveal delay={0.1}>
                <p>
                  Hazrat Syed Mohammed Yahiya Pasha RH dedicated his life to the
                  path of truth — embodying humility, devotion, and an unwavering
                  service to all who sought his guidance. His presence was a
                  source of peace, and his words a lamp for the wayfarer.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  Through decades of teaching and gatherings, he nurtured a
                  community rooted in love of the Divine, reverence for the Ahl
                  al-Bayt, and compassion for all creation. His legacy lives on in
                  the hearts of his followers and the mission carried by his
                  noble sons.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Journey timeline */}
      <section className="bg-emerald-50/60 py-16 sm:py-24">
        <div className="container-shrine">
          <Reveal className="text-center">
            <span className="eyebrow">The Journey</span>
            <h2 className="heading-display mt-4 text-3xl text-emerald-900 sm:text-4xl">
              Milestones of a Sacred Life
            </h2>
            <OrnamentDivider className="mt-6" />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {journey.map((stage, i) => (
              <Reveal key={stage.period} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-gold-500/20 bg-white p-7 shadow-soft">
                  <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
                    {stage.period}
                  </span>
                  <p className="mt-3 text-base leading-relaxed text-emerald-800/85">
                    {stage.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <blockquote className="mx-auto mt-16 max-w-3xl text-center">
              <p className="font-serif text-2xl italic leading-relaxed text-emerald-900 sm:text-3xl">
                “The heart that remembers is never truly alone; in remembrance it
                finds its home.”
              </p>
              <OrnamentDivider className="mt-6" />
            </blockquote>
          </Reveal>
        </div>
      </section>
    </>
  );
}
