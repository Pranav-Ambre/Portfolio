"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";

import { journey } from "@/data/journey";
import styles from "./JourneyTimeline.module.scss";

const curvePath =
  "M50 0 C50 55 72 110 50 166 C28 222 28 277 50 333 C72 389 72 444 50 500 C28 556 28 611 50 667 C72 722 72 778 50 833 C28 889 28 944 50 1000";

export default function JourneyTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);

  // Measure only the actual timeline container.
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 85%", "end 85%"],
  });

  return (
    <section className={styles.section} aria-labelledby="journey-title">
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>MY STORY</span>

          <h2 id="journey-title">My Journey</h2>

          <p>
            A timeline of the experiences, milestones and learning that have
            shaped my journey as a developer.
          </p>
        </header>

        <div ref={timelineRef} className={styles.timeline}>
          <div className={styles.track} aria-hidden="true">
            {/* Desktop curved timeline */}
            <svg
              className={styles.trackSvg}
              viewBox="0 0 100 1000"
              preserveAspectRatio="none"
            >
              {/* Permanent light-grey line */}
              <path className={styles.trackBase} d={curvePath} />

              {/* Dark line revealed according to scroll progress */}
              <motion.path
                className={styles.trackActive}
                d={curvePath}
                style={{
                  pathLength: scrollYProgress,
                }}
              />
            </svg>

            {/* Mobile straight timeline */}
            <div className={styles.mobileTrackBase} />

            <motion.div
              className={styles.mobileTrackActive}
              style={{
                scaleY: scrollYProgress,
              }}
            />
          </div>

          {journey.map((item, index) => (
            <article
              className={`${styles.item} ${
                index % 2 === 0 ? styles.left : styles.right
              }`}
              key={`${item.when}-${item.title}`}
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
