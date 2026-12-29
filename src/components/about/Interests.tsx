import { interests } from "@/data/interests";
import styles from "./SkillsInterests.module.scss";

export default function Interests() {
  return (
    <section
      className={styles.interestsSection}
      aria-labelledby="interests-title"
    >
      <header className={styles.interestsHeader}>
        <span className={styles.interestsEyebrow}>BEYOND THE CODE</span>

        <h2 id="interests-title">Areas of Interest</h2>

        <p>Things that keep me curious, creative and continuously learning.</p>
      </header>

      <div className={styles.interestsGrid}>
        {interests.map(({ title, description }, index) => (
          <article className={styles.interestCard} key={title}>
            <div className={styles.interestTop}>
              <span className={styles.interestNumber}>
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className={styles.interestLine} />
            </div>

            <h3>{title}</h3>

            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
