import { ArrowRight, Award, Trophy } from "lucide-react";
import Link from "next/link";
import { achievements } from "@/data/achievements";
import styles from "./AchievementHighlights.module.scss";

const wins = achievements.filter((item) => item.type === "win");
const certifications = achievements.filter(
  (item) => item.type === "certification",
);

export default function AchievementHighlights() {
  return (
    <section className={styles.section} aria-labelledby="achievements-title">
      <div className={styles.inner}>
        <h2 id="achievements-title">Achievements</h2>

        <ul className={styles.wins}>
          {wins.map(({ title, event, summary }) => (
            <li key={event} className={styles.win}>
              <Trophy size={28} aria-hidden="true" />
              <h3 className={styles.event}>{event}</h3>
              <p className={styles.result}>{title}</p>
              <p className={styles.summary}>{summary}</p>
            </li>
          ))}
        </ul>

        <ul className={styles.certifications}>
          {certifications.map(({ title, event, summary }) => (
            <li key={title} className={styles.certification}>
              <Award size={24} aria-hidden="true" />
              <div>
                <h3 className={styles.certificate}>{title}</h3>
                <p className={styles.summary}>
                  {event}. {summary}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <Link href="/achievements" className={`button ${styles.button}`}>
          View all achievements
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
