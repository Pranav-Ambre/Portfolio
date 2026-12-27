import { education } from "@/data/education";
import styles from "./About.module.scss";

export default function EducationList() {
  return (
    <section className={styles.section} aria-labelledby="education-title">
      <h2 id="education-title">Education</h2>
      <ul className={styles.list}>
        {education.map(({ course, institution, period, score }) => (
          <li key={course} className={styles.row}>
            <p className={styles.period}>{period}</p>
            <div>
              <h3 className={styles.name}>{course}</h3>
              <p className={styles.place}>{institution}</p>
              <strong>{score}</strong>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
