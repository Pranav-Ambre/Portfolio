
import { skillGroups } from "@/data/skills";
import TechnologyIcon from "@/components/ui/TechnologyIcon";
import styles from "./SkillsInterests.module.scss";

export default function SkillGroups() {
  return (
    <section
      className={styles.section}
      aria-labelledby="about-skills-title"
    >
      <header className={styles.header}>
        <span className={styles.eyebrow}>TECHNICAL TOOLKIT</span>
        <h2 id="about-skills-title">Technologies &amp; Tools</h2>
      </header>

      <div className={styles.categories}>
        {skillGroups.map(({ category, skills }) => (
          <div className={styles.category} key={category}>
            <div className={styles.categoryHeader}>
              <h3>{category}</h3>
              <span>
                {/* {String(skills.length).padStart(2, "0")} */}
              </span>
            </div>

            <div className={styles.skillsGrid}>
              {skills.map((skill) => (
                <article
                  className={styles.skillCard}
                  key={skill}
                  title={skill}
                >
                  <div className={styles.iconWrapper}>
                    <TechnologyIcon
                      name={skill}
                      className={styles.technologyIcon}
                    />
                  </div>

                  <span className={styles.skillName}>
                    {skill}
                  </span>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
