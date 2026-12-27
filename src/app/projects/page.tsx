import type { Metadata } from "next";
import ProjectGallery from "@/components/projects/ProjectGallery";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <main>
      <h1>Projects</h1>
      <p>Web applications I’ve built, from real-time booking to AI-powered chat.</p>
      <ProjectGallery />
    </main>
  );
}