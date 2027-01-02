import {
  ArrowUpRight,
  Code2,
  GraduationCap,
  Medal,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import styles from "./AboutPreview.module.scss";

const highlights = [
  {
    icon: Code2,
    value: "10+",
    label: "Hackathons Participated",
    className: "cardFour",
  },
  {
    icon: Trophy,
    value: "SIH",
    label: "2026 Finalist",
    className: "cardTwo",
  },
  {
    icon: Medal,
    value: "Winner",
    label: "State-Level Project Competition",
    className: "cardThree",
  },
  {
    icon: Code2,
    value: "150+",
    label: "LeetCode",
    className: "cardOne",
  },
];

export default function AboutPreview() {
  return (
    <section className={styles.section} aria-labelledby="about-title">
      <div className={styles.inner}>
        {/* LEFT: ABOUT CONTENT */}
        <div className={styles.content}>
          <h2 id="about-title" className={styles.heading}>
            Who Am I <span>?</span>
          </h2>

          <p className={styles.paragraph}>
            I&apos;m Pranav Ambre, an Information Technology engineering student
            with a diploma background in IT. My journey in technology is driven
            by curiosity, continuous learning and a passion for building
            practical software solutions.
          </p>

          <p className={styles.paragraph}>
            I work with technologies like JavaScript, React, Node.js, Express.js,
            REST APIs and enjoy developing full-stack applications with
            meaningful features. From participating in hackathons to building
            AI-powered projects, I constantly look for opportunities to turn
            ideas into working products.
          </p>

          <div className={styles.bottom}>
            <Link href="/about" className={styles.storyButton}>
              Read My Story
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* RIGHT: ACHIEVEMENT CARDS */}
        <div className={styles.visual} aria-label="Personal achievements">
          <div className={styles.orbit} aria-hidden="true" />

          <div className={styles.cards}>
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.label}
                  className={`${styles.card} ${styles[item.className]}`}
                >
                  <span className={styles.cardIcon}>
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>

                  <strong className={styles.cardValue}>{item.value}</strong>

                  <span className={styles.cardLabel}>{item.label}</span>
                </article>
              );
            })}
          </div>

          <span className={styles.visualCaption}>
            LEARNING <span>/</span> BUILDING <span>/</span> GROWING
          </span>
        </div>
      </div>
    </section>
  );
}
