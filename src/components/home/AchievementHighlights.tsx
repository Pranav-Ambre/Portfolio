import { ArrowRight, Award, Trophy, Sparkles } from "lucide-react";
import Link from "next/link";

import { achievements } from "@/data/achievements";
import styles from "./AchievementHighlights.module.scss";

const wins = achievements.filter((item) => item.type === "win");

const certifications = achievements.filter(
  (item) => item.type === "certification",
);

export default function AchievementHighlights() {
  const featured = wins[0];
  const otherWins = wins.slice(1);

  return (
    <section className={styles.section} aria-labelledby="achievements-title">
      <div className={styles.inner}>
        {/* SECTION HEADER */}
        <header className={styles.header}>
          <div>
            <span className={styles.eyebrow}>04 / RECOGNITION</span>

            <h2 id="achievements-title" className={styles.heading}>
              Recognition & <span>Achievements.</span>
            </h2>

            <p className={styles.description}>
              Milestones, competitions and learning experiences that reflect my
              journey as a developer.
            </p>
          </div>

          <div className={styles.headerIcon} aria-hidden="true">
            <Award size={30} />
          </div>
        </header>

        {/* ACHIEVEMENT HIGHLIGHTS */}
        {wins.length > 0 && (
          <div className={styles.wins}>
            {/* FEATURED ACHIEVEMENT */}
            {featured && (
              <article className={styles.featured}>
                <div className={styles.featuredTop}>
                  <span className={styles.featuredLabel}>
                    <Sparkles size={14} />
                    FEATURED ACHIEVEMENT
                  </span>

                  <Trophy
                    className={styles.featuredTrophy}
                    size={34}
                    aria-hidden="true"
                  />
                </div>

                <div className={styles.featuredContent}>
                  <p className={styles.featuredResult}>{featured.title}</p>

                  <h3>{featured.event}</h3>

                  <p className={styles.featuredSummary}>{featured.summary}</p>
                </div>

                <div className={styles.featuredDecoration}>
                  <Trophy size={150} />
                </div>
              </article>
            )}

            {/* OTHER ACHIEVEMENTS */}
            {otherWins.length > 0 && (
              <div className={styles.otherWins}>
                {otherWins.map((item, index) => (
                  <article
                    key={`${item.event}-${index}`}
                    className={styles.winCard}
                  >
                    <div className={styles.cardIcon}>
                      <Trophy size={21} />
                    </div>

                    <div>
                      <span className={styles.cardLabel}>ACHIEVEMENT</span>

                      <h3>{item.event}</h3>

                      <p className={styles.cardResult}>{item.title}</p>

                      <p className={styles.cardSummary}>{item.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CERTIFICATIONS */}
        {certifications.length > 0 && (
          <div className={styles.certificationSection}>
            <div className={styles.subHeading}>
              <div>
                <span className={styles.eyebrow}>CONTINUOUS LEARNING</span>

                <h3>Certifications & Learning</h3>
              </div>

              <Award size={25} aria-hidden="true" />
            </div>

            <div className={styles.certifications}>
              {certifications.map((item, index) => (
                <article
                  key={`${item.title}-${index}`}
                  className={styles.certification}
                >
                  <div className={styles.certificationIcon}>
                    <Award size={21} />
                  </div>

                  <div className={styles.certificationContent}>
                    <h4>{item.title}</h4>

                    <p>
                      {item.event}. {item.summary}
                    </p>
                  </div>

                  <ArrowRight
                    className={styles.certificationArrow}
                    size={18}
                    aria-hidden="true"
                  />
                </article>
              ))}
            </div>
          </div>
        )}

        {/* FOOTER */}
        <div className={styles.footer}>
          <p>Every milestone is another step forward.</p>

          <Link href="/achievements" className={styles.button}>
            Explore all achievements
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
