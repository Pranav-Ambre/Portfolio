import { achievements, type Achievement } from "@/data/achievements";
import styles from "./AchievementList.module.scss";

const categories: readonly Achievement["category"][] = [
  "Hackathons",
  "Competitions",
  "Certifications",
];

export default function AchievementList() {
  return (
    <>
      {categories.map((category) => (
        <section
          key={category}
          className={styles.section}
          aria-labelledby={category}
        >
          <h2 id={category} className={styles.category}>
            {category}
          </h2>

          <div>
            {achievements
              .filter((item) => item.category === category)
              .map(({ title, event, summary, sampleDetails }) => (
                <article key={event} className={styles.item}>
                  <h3 className={styles.event}>{event}</h3>
                  <p className={styles.result}>{title}</p>
                  <p>{summary}</p>

                  <dl className={styles.details}>
                    {sampleDetails.map(({ label, value }) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className={styles.note}>
                    Placeholder details, to be replaced.
                  </p>
                </article>
              ))}
          </div>
        </section>
      ))}
    </>
  );
}
