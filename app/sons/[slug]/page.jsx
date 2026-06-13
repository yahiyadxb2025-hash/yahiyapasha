import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ArchFrame, OrnamentDivider } from "@/components/ui/Ornaments";
import { Icon } from "@/components/ui/Icons";
import { sons, getSon } from "@/lib/data";

export function generateStaticParams() {
  return sons.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const son = getSon(params.slug);
  if (!son) return { title: "Profile Not Found" };
  return {
    title: son.name,
    description: `${son.name} — ${son.role}. Part of the noble lineage continuing the mission of Hazrat Yahiya Pasha RH.`,
  };
}

export default function SonProfilePage({ params }) {
  const son = getSon(params.slug);
  if (!son) notFound();

  const others = sons.filter((s) => s.slug !== son.slug);

  return (
    <>
      <PageHero
        eyebrow="The Noble Lineage"
        title={son.name}
        subtitle={son.role}
      />

      <section className="bg-ivory py-16 sm:py-24 texture-paper">
        <div className="container-shrine grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="mx-auto w-full max-w-sm">
            <ArchFrame className="aspect-[3/4]">
              <div className="relative h-full w-full bg-gradient-to-b from-emerald-700 to-emerald-950">
                <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_35%,rgba(201,162,39,0.25),transparent)]" />
                <div className="absolute inset-0 grid place-items-center">
                  <span className="font-display text-6xl text-gold-200/90">
                    {son.initials}
                  </span>
                </div>
              </div>
            </ArchFrame>
          </Reveal>

          <div>
            <Reveal>
              <span className="eyebrow">Profile</span>
              <h2 className="heading-display mt-4 text-3xl text-emerald-900 sm:text-4xl">
                Continuing the Sacred Mission
              </h2>
              <OrnamentDivider className="mt-6 justify-start [&>span]:!w-12" />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-base leading-relaxed text-emerald-800/85 sm:text-lg">
                {son.note}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 text-base leading-relaxed text-emerald-800/75">
                A detailed biography, contributions, and writings are being
                compiled and will be added to this profile soon, inshaAllah.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <Link href="/legacy#sons" className="btn-emerald mt-8">
                <Icon name="arrow-right" size={16} className="rotate-180" />
                Back to The Four Sons
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Other sons */}
      <section className="bg-emerald-50/60 py-16 sm:py-24">
        <div className="container-shrine">
          <Reveal className="text-center">
            <span className="eyebrow">The Lineage</span>
            <h2 className="heading-display mt-4 text-2xl text-emerald-900 sm:text-3xl">
              Other Profiles
            </h2>
            <OrnamentDivider className="mt-6" />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {others.map((o, i) => (
              <Reveal key={o.slug} delay={i * 0.1}>
                <Link
                  href={`/sons/${o.slug}`}
                  className="group block rounded-2xl border border-gold-500/20 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-gold"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-b from-emerald-700 to-emerald-950 font-display text-xl text-gold-200">
                    {o.initials}
                  </span>
                  <h3 className="heading-display mt-4 text-lg leading-snug text-emerald-900">
                    {o.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-gold-600">
                    {o.role}
                  </p>
                  <span className="link-underline mt-4">
                    View Profile
                    <Icon name="arrow-right" size={14} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
