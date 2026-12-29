import type { Metadata } from "next";
import AchievementList from "@/components/achievements/AchievementList";
import styles from "./Achievements.module.scss";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Explore my hackathons, competitions, awards and certifications.",
};

export default function AchievementsPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>MILESTONES & RECOGNITION</span>

        <h1>Achievements</h1>

        <p>
          Hackathon experiences, competition victories and learning milestones
          that reflect my journey as a developer.
        </p>
      </header>

      <AchievementList />
    </main>
  );
}
