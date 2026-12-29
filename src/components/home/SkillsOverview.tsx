"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { skillGroups } from "@/data/skills";
import styles from "./SkillsOverview.module.scss";
import TechnologyIcon from "@/components/ui/TechnologyIcon";

const ALL = "All";

const filters = [ALL, ...skillGroups.map((group) => group.category)];

export default function SkillsOverview() {
  const [active, setActive] = useState(ALL);

  const visibleSkills = useMemo(() => {
    return skillGroups
      .filter((group) => active === ALL || group.category === active)
      .flatMap((group) => group.skills);
  }, [active]);

  // Duplicate groups create the seamless All-category slideshow.
  const duration = Math.max(14, visibleSkills.length * 1.7);

  const animationStyle = {
    "--marquee-duration": `${duration}s`,
  } as CSSProperties;

  return (
    <section className={styles.section} aria-labelledby="skills-title">
      <div className={styles.container}>
        {/* SECTION HEADER */}
        <header className={styles.header}>
          <span className={styles.eyebrow}>MY TOOLKIT</span>

          <h2 id="skills-title" className={styles.title}>
            Technologies I Work With
          </h2>

          <p className={styles.subtitle}>
            Technologies and tools I use to build modern, scalable and
            meaningful digital experiences.
          </p>
        </header>

        {/* CATEGORY FILTERS */}
        <div
          className={styles.filters}
          role="group"
          aria-label="Filter technologies by category"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={styles.filter}
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* TECHNOLOGY SHOWCASE */}
        <div
          className={`${styles.marquee} ${
            active === ALL ? styles.animated : styles.static
          }`}
          aria-label={`${active} technologies`}
        >
          <div key={active} className={styles.track} style={animationStyle}>
            {/* First group */}
            <div className={styles.group}>
              {visibleSkills.map((skill) => (
                <div key={skill} className={styles.skillCard} title={skill}>
                  <div className={styles.logoWrapper}>
                    <TechnologyIcon
                      name={skill}
                      className={styles.technologyLogo}
                    />
                  </div>

                  <span className={styles.skillName}>{skill}</span>
                </div>
              ))}
            </div>

            {/* Duplicate only for All slideshow */}
            {active === ALL && (
              <div className={styles.group} aria-hidden="true">
                {visibleSkills.map((skill) => (
                  <div key={skill} className={styles.skillCard}>
                    <div className={styles.logoWrapper}>
                      <TechnologyIcon
                        name={skill}
                        className={styles.technologyLogo}
                      />
                    </div>

                    <span className={styles.skillName}>{skill}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* FOOTER */}
        <div className={styles.footer}>
          <span className={styles.skillCount}>
            <span className={styles.statusDot} />
            SHOWING {visibleSkills.length} TECHNOLOGIES
          </span>

          <Link href="/about" className={styles.more}>
            More about my background
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
