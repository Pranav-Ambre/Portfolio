import { interests } from "@/data/interests";
import styles from "./SkillsInterests.module.scss";

export default function Interests() {
  return (
    <section className={styles.section} aria-labelledby="interests-title">
      <h2 id="interests-title">Interests</h2>
      <div className={styles.grid}>
        {interests.map(({ title, description }) => (
          <div key={title} className={styles.group}>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.text}>{description}</p>
          </div>
        ))}
      </div>
      <p className={styles.note}>Sample interests, to be replaced.</p>
    </section>
  );
}
