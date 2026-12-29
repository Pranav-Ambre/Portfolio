import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import SkillsOverview from "@/components/home/SkillsOverview";
import ContactCta from "@/components/home/ContactCta";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function HomePage() {
  return (
    <main id="top" data-layout="full">
      {/* HERO */}
      <Hero />

      {/* ABOUT */}
      <ScrollReveal>
        <AboutPreview />
      </ScrollReveal>

      {/* PROJECTS */}
      <ScrollReveal>
        <FeaturedProjects />
      </ScrollReveal>

      {/* SKILLS */}
      <ScrollReveal>
        <SkillsOverview />
      </ScrollReveal>

      {/* CONTACT */}
      <ScrollReveal>
        <ContactCta />
      </ScrollReveal>
    </main>
  );
}
