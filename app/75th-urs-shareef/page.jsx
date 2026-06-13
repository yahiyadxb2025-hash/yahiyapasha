import { UrsHero } from "@/components/urs/UrsHero";
import { UrsPosterSection } from "@/components/urs/UrsPosterSection";
import { UrsCountdown } from "@/components/urs/UrsCountdown";
import { UrsTimeline } from "@/components/urs/UrsTimeline";
import { UrsHighlights } from "@/components/urs/UrsHighlights";
import { UrsVisitorInfo } from "@/components/urs/UrsVisitorInfo";
import { UrsGallery } from "@/components/urs/UrsGallery";
import { UrsFinalCTA } from "@/components/urs/UrsFinalCTA";

export const metadata = {
  title: "75th Urs Shareef — Daily Activities & Event Schedule",
  description:
    "The 75th Urs Shareef of Hazrat Syed Mohammed Yahiya Pasha RH — daily activities, spiritual gatherings, event schedule, countdown, and visitor information.",
  keywords: [
    "75th Urs Shareef",
    "Urs Mubarak",
    "Yahiya Pasha Urs",
    "Daily activities",
    "Spiritual gathering",
    "Dargah event",
  ],
  openGraph: {
    title: "75th Urs Shareef — Hazrat Syed Mohammed Yahiya Pasha RH",
    description:
      "Daily activities, spiritual gatherings, and the full event schedule for the 75th Urs Shareef.",
    type: "website",
  },
};

export default function UrsShareefPage() {
  return (
    <>
      <UrsHero />
      <UrsPosterSection />
      <UrsCountdown />
      <UrsTimeline />
      <UrsHighlights />
      <UrsVisitorInfo />
      <UrsGallery />
      <UrsFinalCTA />
    </>
  );
}
