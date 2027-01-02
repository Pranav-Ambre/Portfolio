
import styles from "./AboutStats.module.scss";

const stats = [
  { value: "Winner", label: "State-Level Project Compition" },
  { value: "150+", label: "LeetCode Problem Solved" },
  { value: "SIH", label: "2026 Finalist" },
  { value: "10+", label: "Hackathons Participated" },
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
