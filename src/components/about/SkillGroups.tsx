import { skillGroups } from "@/data/skills";
import styles from "./SkillsInterests.module.scss";

export default function SkillGroups() {
  return (
    <section className={styles.section} aria-labelledby="about-skills-title">
      <h2 id="about-skills-title">Skills</h2>
      <div className={styles.grid}>
        {skillGroups.map(({ category, skills }) => (
          <div key={category} className={styles.group}>
            <h3 className={styles.title}>{category}</h3>
            <ul className={styles.tags}>
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
