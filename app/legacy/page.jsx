import { PageHero } from "@/components/ui/PageHero";
import { Legacy } from "@/components/sections/Legacy";
import { FourSons } from "@/components/sections/FourSons";
import { MissionToday } from "@/components/sections/MissionToday";

export const metadata = {
  title: "Legacy",
  description:
    "The continuing legacy and spiritual mission of Hazrat Syed Mohammed Yahiya Pasha RH, carried forward by his four sons and devoted followers.",
};

export default function LegacyPage() {
  return (
    <>
      <PageHero
        eyebrow="The Continuing Legacy"
        title="A Mission That Endures"
        subtitle="Teachings preserved, gatherings held, literature shared, and a noble lineage carrying the light forward."
      />
      <Legacy />
      <FourSons />
      <MissionToday />
    </>
  );
}
