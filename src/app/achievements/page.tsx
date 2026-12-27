import type { Metadata } from "next";
import AchievementList from "@/components/achievements/AchievementList";

export const metadata: Metadata = {
  title: "Achievements",
};

export default function AchievementsPage() {
  return (
    <main>
      <h1>Achievements</h1>
      <p>Competitions, hackathons and certifications.</p>
      <AchievementList />
    </main>
  );
}
