import type { Metadata } from "next";
import AboutIntro from "@/components/about/AboutIntro";
import EducationList from "@/components/about/EducationList";
import ExperienceList from "@/components/about/ExperienceList";
import JourneyTimeline from "@/components/about/JourneyTimeline";
import Interests from "@/components/about/Interests";
import SkillGroups from "@/components/about/SkillGroups";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main>
      <AboutIntro />
      <EducationList />
      <ExperienceList />
      <JourneyTimeline />
      <SkillGroups />
      <Interests />
    </main>
  );
}
