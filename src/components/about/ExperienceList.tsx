import { experience } from "@/data/experience";
import styles from "./About.module.scss";

export default function ExperienceList() {
  return (
    <section className={styles.section} aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <ul className={styles.list}>
        {experience.map(({ role, company, period, points, isSample }) => (
          <li key={company} className={styles.row}>
            <div>
              <p className={styles.period}>{period}</p>
              {isSample && (
                <p className={styles.note}>Sample dates, to be replaced.</p>
              )}
            </div>
            <div>
              <h3 className={styles.name}>{role}</h3>
              <p className={styles.place}>{company}</p>
              <ul className={styles.points}>
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
