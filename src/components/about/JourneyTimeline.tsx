"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { journey } from "@/data/journey";
import styles from "./JourneyTimeline.module.scss";

export default function JourneyTimeline() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 60%", "end 60%"],
  });

  const markerTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="journey-title"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>MY STORY</span>
          <h2 id="journey-title">My Journey</h2>
          <p>
            A timeline of the experiences, milestones and learning that have
            shaped my journey as a developer.
          </p>
        </header>

        <div className={styles.timeline}>
          <div className={styles.track}>
            <div className={styles.trackLine} />

            <motion.div
              className={styles.movingPointer}
              style={{ top: markerTop }}
              aria-hidden="true"
            />
          </div>

          {journey.map((item, index) => (
            <article
              className={`${styles.item} ${
                index % 2 === 0 ? styles.left : styles.right
              }`}
              key={item.title}
            >
              <div className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.number}>
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(journey.length).padStart(2, "0")}
                  </span>

                  <span className={styles.year}>{item.when}</span>
                </div>

                <h3>{item.title}</h3>

                <p className={styles.description}>{item.description}</p>
              </div>

              <div className={styles.node} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
