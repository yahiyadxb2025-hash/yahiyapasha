import { Hero } from "@/components/sections/Hero";
import { Spotlight } from "@/components/sections/Spotlight";
import { Introduction } from "@/components/sections/Introduction";
import { Teachings } from "@/components/sections/Teachings";
import { Legacy } from "@/components/sections/Legacy";
import { FourSons } from "@/components/sections/FourSons";
import { MissionToday } from "@/components/sections/MissionToday";
import { WorksTeachings } from "@/components/sections/WorksTeachings";
import { MediaHeritage } from "@/components/sections/MediaHeritage";
import { VisitConnect } from "@/components/sections/VisitConnect";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Spotlight />
      <Introduction />
      <Teachings />
      <Legacy />
      <FourSons />
      <MissionToday />
      <WorksTeachings />
      <MediaHeritage />
      <VisitConnect />
    </>
  );
}
