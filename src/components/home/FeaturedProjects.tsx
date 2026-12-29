"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import ProjectLinks from "@/components/projects/ProjectLinks";
import { featuredProjects as projects } from "@/data/projects";
import styles from "./FeaturedProjects.module.scss";

const SWIPE_DISTANCE = 50;
const pad = (value: number) => String(value).padStart(2, "0");

export default function FeaturedProjects() {
  const [active, setActive] = useState(0);
  const touchStart = useRef(0);
  const reduceMotion = useReducedMotion();

  const last = projects.length - 1;

  const goTo = (index: number) => {
    setActive(Math.min(Math.max(index, 0), last));
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const distance = event.changedTouches[0].clientX - touchStart.current;

    if (Math.abs(distance) > SWIPE_DISTANCE) {
      goTo(active + (distance < 0 ? 1 : -1));
    }
  };

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  };

  if (projects.length === 0) {
    return null;
  }

  return (
    <section className={styles.section} aria-labelledby="featured-title">
      <div className={styles.container}>
        {/* HEADER */}
        <motion.header className={styles.header} {...reveal}>
          <div className={styles.headingGroup}>
            <span className={styles.eyebrow}>SELECTED WORK</span>

            <h2 id="featured-title" className={styles.title}>
              Things I&apos;ve <span>built.</span>
            </h2>

            <p className={styles.subtitle}>
              A selection of projects where ideas turn into functional digital
              experiences.
            </p>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <Link href="/projects" className={styles.exploreButton}>
              Explore all projects
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </motion.div>
        </motion.header>

        {/* PROJECT CAROUSEL */}
        <motion.div
          className={styles.stage}
          {...reveal}
          transition={{
            ...reveal.transition,
            delay: 0.1,
          }}
          onTouchStart={(event) => {
            touchStart.current = event.touches[0].clientX;
          }}
          onTouchEnd={handleTouchEnd}
        >
          {projects.map((project, index) => {
            const offset = index - active;

            return (
              <article
                key={project.slug}
                className={styles.card}
                style={
                  {
                    "--offset": offset,
                    "--distance": Math.abs(offset),
                  } as CSSProperties
                }
                data-active={offset === 0}
                inert={offset !== 0}
                aria-label={`Project ${index + 1}: ${project.title}`}
              >
                <div className={styles.media}>
                  <Image
                    src={project.image}
                    alt={`${project.title} project preview`}
                    fill
                    sizes="(min-width: 64rem) 29rem, (min-width: 40rem) 50vw, 100vw"
                  />

                  <span className={styles.count}>
                    {pad(index + 1)} / {pad(projects.length)}
                  </span>

                  <span className={styles.imageLabel}>FEATURED PROJECT</span>
                </div>

                <div className={styles.body}>
                  <div className={styles.projectTop}>
                    <span className={styles.category}>{project.category}</span>

                    <span className={styles.projectNumber}>
                      PROJECT {pad(index + 1)}
                    </span>
                  </div>

                  <h3 className={styles.name}>{project.title}</h3>

                  <p className={styles.description}>{project.description}</p>

                  <div className={styles.techSection}>
                    <span className={styles.techLabel}>TECHNOLOGIES</span>

                    <div className={styles.tech}>
                      {project.tech.slice(0, 5).map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  </div>

                  <div className={styles.projectLinks}>
                    <ProjectLinks project={project} />
                  </div>

                  {project.isSample && (
                    <p className={styles.note}>
                      Sample image and links, to be replaced.
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </motion.div>

        {/* CAROUSEL CONTROLS */}
        <motion.div
          className={styles.controls}
          {...reveal}
          transition={{
            ...reveal.transition,
            delay: 0.15,
          }}
        >
          <div className={styles.counter}>
            <strong>{pad(active + 1)}</strong>
            <span>/</span>
            {pad(projects.length)}
          </div>

          <div className={styles.progressTrack} aria-hidden="true">
            <span
              style={{
                width: `${((active + 1) / projects.length) * 100}%`,
              }}
            />
          </div>

          <div className={styles.navigation}>
            <button
              type="button"
              className={styles.arrow}
              onClick={() => goTo(active - 1)}
              disabled={active === 0}
              aria-label="Previous project"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>

            <button
              type="button"
              className={styles.arrow}
              onClick={() => goTo(active + 1)}
              disabled={active === last}
              aria-label="Next project"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
