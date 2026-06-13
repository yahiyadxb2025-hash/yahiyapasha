import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { OrnamentDivider } from "@/components/ui/Ornaments";
import { Icon } from "@/components/ui/Icons";

export const metadata = {
  title: "Irshadat & Teachings",
  description:
    "Selected teachings, spiritual guidance, and irshadat of Hazrat Syed Mohammed Yahiya Pasha RH.",
};

const themes = [
  { icon: "heart", title: "Remembrance", text: "Keep the heart polished through constant dhikr; turn to the One in every moment, in ease and in trial." },
  { icon: "hands", title: "Service & Humility", text: "True elevation is found in lowering oneself for the sake of others, serving without expectation of reward." },
  { icon: "lamp", title: "Knowledge & Light", text: "Seek knowledge that illuminates action — for light unacted upon is a lamp left unlit." },
  { icon: "moon", title: "Patience & Trust", text: "In every trial there is refinement; in patience, nearness. Trust the wisdom woven into every decree." },
  { icon: "compass", title: "Sincerity", text: "Let the intention be for the Divine alone; deeds are weighed not by their size but by the sincerity behind them." },
  { icon: "users", title: "Compassion", text: "Treat every creature with mercy; the door of nearness opens to those who are gentle with creation." },
];

const sayings = [
  "When the tongue grows quiet, the heart begins to speak.",
  "Give freely, for what is held tightly is soon lost; what is given returns multiplied.",
  "The seeker walks slowly, but never turns back.",
  "Knowledge without humility is a burden; humility without knowledge is a lamp without oil.",
];

export default function TeachingsPage() {
  return (
    <>
      <PageHero
        eyebrow="Irshadat & Teachings"
        title="Guidance for the Seeking Heart"
        subtitle="A selection of teachings drawn from a lifetime of remembrance, service, and love of the Divine."
      />

      {/* Themes grid */}
      <section className="bg-ivory py-16 sm:py-24 texture-paper">
        <div className="container-shrine">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {themes.map((t, i) => (
              <Reveal key={t.title} delay={(i % 3) * 0.08}>
                <article className="group h-full rounded-2xl border border-gold-500/20 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-gold">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-800 text-gold-300 transition-colors group-hover:bg-gold-gradient group-hover:text-ink">
                    <Icon name={t.icon} size={22} />
                  </span>
                  <h3 className="heading-display mt-5 text-xl text-emerald-900">{t.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-emerald-800/75">{t.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sayings */}
      <section className="relative overflow-hidden bg-emerald-950 py-16 text-ivory sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_0%,rgba(201,162,39,0.1),transparent)]" />
        <div className="container-shrine relative">
          <Reveal className="text-center">
            <span className="eyebrow">In His Words</span>
            <h2 className="heading-display mt-4 text-3xl text-ivory sm:text-4xl">
              Pearls of Counsel
            </h2>
            <OrnamentDivider className="mt-6" />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {sayings.map((s, i) => (
              <Reveal key={i} delay={(i % 2) * 0.1}>
                <blockquote className="card-emerald h-full p-7">
                  <span className="font-display text-4xl text-gold-400">“</span>
                  <p className="-mt-3 font-serif text-xl italic leading-relaxed text-ivory/90">
                    {s}
                  </p>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
