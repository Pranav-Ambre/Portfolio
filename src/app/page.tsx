import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import SkillsOverview from "@/components/home/SkillsOverview";
import AchievementHighlights from "@/components/home/AchievementHighlights";
import ContactCta from "@/components/home/ContactCta";

export default function HomePage() {
  return (
    <main data-layout="full">
      <Hero />
      <AboutPreview />
      <FeaturedProjects />
      <SkillsOverview />
      <AchievementHighlights />
      <ContactCta />
    </main>
  );
}
