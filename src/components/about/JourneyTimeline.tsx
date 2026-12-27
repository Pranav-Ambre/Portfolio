import { journey } from "@/data/journey";
import styles from "./JourneyTimeline.module.scss";

export default function JourneyTimeline() {
  return (
    <section className={styles.section} aria-labelledby="journey-title">
      <h2 id="journey-title">My journey</h2>
      <ol className={styles.timeline}>
        {journey.map(({ when, title, description, sampleNote }) => (
          <li key={title} className={styles.item}>
            <p className={styles.when}>{when}</p>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.description}>{description}</p>
            {sampleNote && <p className={styles.note}>{sampleNote}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
