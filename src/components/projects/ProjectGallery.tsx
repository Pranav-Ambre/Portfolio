"use client";

import Image from "next/image";
import { useState } from "react";
import { projectFilters, projects, type ProjectFilter } from "@/data/projects";
import ProjectLinks from "./ProjectLinks";
import styles from "./ProjectGallery.module.scss";

type ActiveFilter = ProjectFilter | "All";

const filters: readonly ActiveFilter[] = ["All", ...projectFilters];

export default function ProjectGallery() {
  const [activeFilter, setActiveFilter] = useState<ActiveFilter>("All");

  const visibleProjects = projects.filter(
    (project) =>
      activeFilter === "All" || project.filters.includes(activeFilter),
  );

  return (
    <section className={styles.gallery} aria-label="Project collection">
      <div className={styles.toolbar}>
        <div
          className={styles.filters}
          role="group"
          aria-label="Filter projects by category"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`${styles.filter} ${
                activeFilter === filter ? styles.activeFilter : ""
              }`}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.resultsBar}>
        <span>
          Showing {visibleProjects.length} of {projects.length} projects
        </span>
        <span>01 — {String(visibleProjects.length).padStart(2, "0")}</span>
      </div>

      {visibleProjects.length > 0 ? (
        <div className={styles.grid}>
          {visibleProjects.map((project, index) => (
            <article key={project.slug} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw"
                  className={styles.image}
                />

                <span className={styles.imageIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className={styles.cardContent}>
                <div className={styles.cardMeta}>
                  <span>{project.category}</span>
                  <span>{project.shortTitle}</span>
                </div>

                <h2 className={styles.title}>{project.title}</h2>

                <p className={styles.description}>{project.description}</p>

                <div className={styles.technologies}>
                  {project.tech.slice(0, 4).map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}

                  {project.tech.length > 4 && (
                    <span>+{project.tech.length - 4}</span>
                  )}
                </div>

                <div className={styles.cardFooter}>
                  <ProjectLinks project={project} />
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          No projects available in this category.
        </div>
      )}
    </section>
  );
}
