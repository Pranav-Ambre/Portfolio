import { education } from "@/data/education";
import styles from "./EducationList.module.scss";

export default function EducationList() {
  return (
    <section className={styles.section} aria-labelledby="education-title">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>ACADEMIC BACKGROUND</span>

          <h2 id="education-title">Education</h2>
        </div>

        <div className={styles.list}>
          {education.map(
            ({ course, institution, period, score, description }, index) => (
              <article className={styles.item} key={course}>
                <div className={styles.period}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{period}</p>
                </div>

                <div className={styles.details}>
                  <h3>{course}</h3>

                  <p className={styles.institution}>{institution}</p>

                  <p className={styles.description}>{description}</p>
                </div>

                <div className={styles.result}>
                  <span>{score}</span>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
