"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import {
  achievements,
  type Achievement,
  type AchievementCategory,
} from "@/data/achievements";

import AchievementDetailsModal from "./AchievementDetailsModal";
import styles from "./AchievementList.module.scss";

type FilterCategory = "All" | AchievementCategory;

const categories: FilterCategory[] = [
  "All",
  "Hackathons",
  "Competitions",
  "Certifications",
];

export default function AchievementList() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");

  const [selectedAchievement, setSelectedAchievement] =
    useState<Achievement | null>(null);

  const filteredAchievements = achievements.filter(
    (achievement) =>
      activeCategory === "All" || achievement.category === activeCategory,
  );

  return (
    <>
      <section className={styles.collection}>
        <div className={styles.toolbar}>
          <div
            className={styles.filters}
            role="group"
            aria-label="Filter achievements"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`${styles.filter} ${
                  activeCategory === category ? styles.activeFilter : ""
                }`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <span className={styles.count}>
            {String(filteredAchievements.length).padStart(2, "0")} ITEMS
          </span>
        </div>

        <div className={styles.grid}>
          {filteredAchievements.map((achievement) => (
            <article key={achievement.event} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={achievement.image}
                  alt={`${achievement.event} achievement`}
                  fill
                  unoptimized
                  sizes="(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw"
                  className={styles.image}
                />
              </div>

              <div className={styles.cardBody}>
                <span className={styles.category}>{achievement.category}</span>

                <h2 className={styles.title}>{achievement.event}</h2>

                <p className={styles.result}>{achievement.title}</p>

                <p className={styles.description}>{achievement.summary}</p>

                <button
                  type="button"
                  className={styles.cardFooter}
                  onClick={() => setSelectedAchievement(achievement)}
                >
                  <span>View Story</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredAchievements.length === 0 && (
          <p className={styles.empty}>
            No achievements available in this category.
          </p>
        )}
      </section>

      {selectedAchievement && (
        <AchievementDetailsModal
          achievement={selectedAchievement}
          onClose={() => setSelectedAchievement(null)}
        />
      )}
    </>
  );
}
