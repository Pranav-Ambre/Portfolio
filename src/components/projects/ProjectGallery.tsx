
"use client";

import Image from "next/image";
import { useState } from "react";

import {
  projectFilters,
  projects,
  type Project,
  type ProjectFilter,
} from "@/data/projects";

import ProjectLinks from "./ProjectLinks";
import ProjectDetailsModal from "./ProjectDetailsModal";
import styles from "./ProjectGallery.module.scss";

type ActiveFilter = ProjectFilter | "All";

const filters: readonly ActiveFilter[] = ["All", ...projectFilters];

export default function ProjectGallery() {
  const [activeFilter, setActiveFilter] =
    useState<ActiveFilter>("All");

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const visibleProjects = projects.filter(
    (project) =>
      activeFilter === "All" ||
      project.filters.includes(activeFilter),
  );

  return (
    <>
      <section className={styles.gallery} aria-label="Project collection">
        <div className={styles.galleryTop}>
          <div
            className={styles.filters}
            role="group"
            aria-label="Filter projects"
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

          <span className={styles.count}>
            {String(visibleProjects.length).padStart(2, "0")} PROJECTS
          </span>
        </div>

        <div className={styles.grid}>
          {visibleProjects.map((project) => (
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
              </div>

              <div className={styles.cardBody}>
                <span className={styles.category}>
                  {project.category}
                </span>

                <h2 className={styles.title}>{project.title}</h2>

                <p className={styles.description}>
                  {project.description}
                </p>

                <div className={styles.technologyList}>
                  {project.tech.slice(0, 4).map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}

                  {project.tech.length > 4 && (
                    <span>+{project.tech.length - 4}</span>
                  )}
                </div>

                <div className={styles.cardFooter}>
                  <button
                    type="button"
                    className={styles.detailsButton}
                    onClick={() => setSelectedProject(project)}
                  >
                    Details
                    <span aria-hidden="true">↗</span>
                  </button>

                  <ProjectLinks project={project} />
                </div>
              </div>
            </article>
          ))}
        </div>

        {visibleProjects.length === 0 && (
          <p className={styles.empty}>
            No projects available in this category.
          </p>
        )}
      </section>

      {selectedProject && (
        <ProjectDetailsModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
