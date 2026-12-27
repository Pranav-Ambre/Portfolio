"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { skillGroups } from "@/data/skills";
import styles from "./SkillsOverview.module.scss";

const ALL = "All";
const filters = [ALL, ...skillGroups.map((group) => group.category)];

export default function SkillsOverview() {
  const [active, setActive] = useState(ALL);

  const visibleSkills = skillGroups
    .filter((group) => active === ALL || group.category === active)
    .flatMap((group) => group.skills);

  return (
    <section className={styles.section} aria-labelledby="skills-title">
      <h2 id="skills-title">Technologies I work with</h2>

      <div className={styles.filters} role="group" aria-label="Filter skills by category">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={styles.filter}
            aria-pressed={filter === active}
            onClick={() => setActive(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <ul className={styles.grid}>
        {visibleSkills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <Link href="/about" className={styles.more}>
        More about my background
        <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </section>
  );
}