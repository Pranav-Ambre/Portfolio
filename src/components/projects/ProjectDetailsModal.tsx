"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, ExternalLink, CheckCircle2 } from "lucide-react";

import type { Project } from "@/data/projects";
import { caseStudies } from "@/data/caseStudies";
import styles from "./ProjectDetailsModal.module.scss";
import { FaGithub } from "react-icons/fa";

interface ProjectDetailsModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectDetailsModal({
  project,
  onClose,
}: ProjectDetailsModalProps) {
  const caseStudy = caseStudies.find((study) => study.slug === project.slug);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={19} />
        </button>

        <div className={styles.content}>
          {/* Project image preview */}
          <div className={styles.imageWrapper}>
            <Image
              src={project.image}
              alt={`${project.title} project preview`}
              fill
              sizes="(max-width: 650px) 100vw, 40vw"
              className={styles.image}
              priority
            />
          </div>

          {/* Project details */}
          <div className={styles.details}>
            <span className={styles.category}>{project.category}</span>

            <h2 id="project-modal-title" className={styles.title}>
              {project.title}
            </h2>

            <div className={styles.section}>
              <h3>Project Overview</h3>
              <p>{caseStudy?.overview || project.description}</p>
            </div>

            <div className={styles.section}>
              <h3>Technologies Used</h3>

              <div className={styles.technologies}>
                {project.tech.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>

            {caseStudy && (
              <>
                <div className={styles.section}>
                  <h3>Key Features</h3>

                  <ul className={styles.featureList}>
                    {caseStudy.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={16} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.section}>
                  <h3>The Problem</h3>
                  <p>{caseStudy.problem}</p>
                </div>

                <div className={styles.section}>
                  <h3>The Solution</h3>
                  <p>{caseStudy.solution}</p>
                </div>

                <div className={styles.section}>
                  <h3>My Contribution</h3>
                  <p>{caseStudy.contribution}</p>
                </div>

                <div className={styles.section}>
                  <h3>Challenges Faced</h3>
                  <p>{caseStudy.challenges}</p>
                </div>
              </>
            )}

            <div className={styles.actions}>
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryAction}
                >
                  <FaGithub size={17} />
                  GitHub
                  <ExternalLink size={14} />
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryAction}
                >
                  Live Demo
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
