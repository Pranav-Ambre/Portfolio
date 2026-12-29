
import styles from "./AboutStats.module.scss";

const stats = [
  { value: "10+", label: "Hackathons Participated" },
  { value: "90.19%", label: "Diploma Score" },
  { value: "SIH", label: "2026 Finalist" },
  { value: "3rd", label: "State-Level Project Prize" },
];

export default function AboutStats() {
  return (
    <section className={styles.section} aria-label="Achievements">
      <div className={styles.grid}>
        {stats.map((stat) => (
          <article className={styles.card} key={stat.label}>
            <h2>{stat.value}</h2>
            <p>{stat.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
