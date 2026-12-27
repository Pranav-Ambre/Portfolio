"use client";

import Image from "next/image";
import { useState } from "react";
import { projectFilters, projects, type ProjectFilter } from "@/data/projects";
import ProjectLinks from "./ProjectLinks";
import styles from "./ProjectGallery.module.scss";

type ActiveFilter = ProjectFilter | "All";
const filters: readonly ActiveFilter[] = ["All", ...projectFilters];

export default function ProjectGallery() {
  const [active, setActive] = useState<ActiveFilter>("All");

  const visible = projects.filter(
    (project) => active === "All" || project.filters.includes(active),
  );

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter projects">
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

      <div className={styles.grid}>
        {visible.map((project) => (
          <article key={project.slug} className={styles.card}>
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              width={1600}
              height={1000}
              sizes="(min-width: 64rem) 36rem, 100vw"
              className={styles.image}
            />
            <div className={styles.body}>
              <p className={styles.category}>{project.category}</p>
              <h2 className={styles.title}>{project.title}</h2>
              <p>{project.description}</p>
              <p className={styles.tech}>{project.tech.join(" · ")}</p>
              <ProjectLinks project={project} />
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
