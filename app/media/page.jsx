import { PageHero } from "@/components/ui/PageHero";
import { MediaHeritage } from "@/components/sections/MediaHeritage";

export const metadata = {
  title: "Media & Heritage Archive",
  description:
    "Photographs, videos, archives, and historical records preserving the sacred legacy of Hazrat Syed Mohammed Yahiya Pasha RH.",
};

export default function MediaPage() {
  return (
    <>
      <PageHero
        eyebrow="Media & Heritage Archive"
        title="Moments Preserved in Time"
        subtitle="A growing archive of photographs, recordings, and historical records honouring a sacred legacy."
      />
      <MediaHeritage />
    </>
  );
}
