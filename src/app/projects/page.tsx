import type { Metadata } from "next";
import ProjectGallery from "@/components/projects/ProjectGallery";
import styles from "./Projects.module.scss";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore software applications and development projects by Pranav Ambre.",
};

export default function ProjectsPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>PROJECT ARCHIVE</span>

        <h1>Projects &amp; Case Studies</h1>

        <p className={styles.description}>
          Software applications, independent projects, and technical experiments
          built through problem-solving and practical development.
        </p>
      </header>

      <ProjectGallery />
    </main>
  );
}
