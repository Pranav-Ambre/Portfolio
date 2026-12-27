"use client";

// import { ArrowLeft, ArrowRight, Code, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties, type TouchEvent } from "react";
import styles from "./FeaturedProjects.module.scss";
import ProjectLinks from "@/components/projects/ProjectLinks";
import { featuredProjects as projects } from "@/data/projects";
import { ArrowLeft, ArrowRight } from "lucide-react";

const SWIPE_DISTANCE = 50;
const pad = (value: number) => String(value).padStart(2, "0");

export default function FeaturedProjects() {
  const [active, setActive] = useState(0);
  const touchStart = useRef(0);
  const last = projects.length - 1;

  const goTo = (index: number) => setActive(Math.min(Math.max(index, 0), last));

  const handleTouchEnd = (event: TouchEvent) => {
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > SWIPE_DISTANCE)
      goTo(active + (distance < 0 ? 1 : -1));
  };

  return (
    <section className={styles.section} aria-labelledby="featured-title">
      <div className={styles.header}>
        <div>
          <p className={styles.kicker}>Selected projects</p>
          <h2 id="featured-title" className={styles.title}>
            Things I’ve built
          </h2>
        </div>
        <Link href="/projects" className="button">
          Explore all projects
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>

      <div
        className={styles.stage}
        onTouchStart={(event) =>
          (touchStart.current = event.touches[0].clientX)
        }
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
            >
              <div className={styles.media}>
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(min-width: 40rem) 32rem, 100vw"
                />
                <span className={styles.count}>
                  {pad(index + 1)} / {pad(projects.length)}
                </span>
              </div>

              <div className={styles.body}>
                <p className={styles.category}>{project.category}</p>
                <h3 className={styles.name}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>
                <p className={styles.tech}>
                  {project.tech.slice(0, 5).join(" · ")}
                </p>

                <ProjectLinks project={project} />

                {project.isSample && (
                  <p className={styles.note}>
                    Sample image and links, to be replaced.
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => goTo(active - 1)}
          disabled={active === 0}
          aria-label="Previous project"
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>

        <div className={styles.tabs}>
          {projects.map((project, index) => (
            <button
              key={project.slug}
              type="button"
              className={styles.tab}
              aria-pressed={index === active}
              onClick={() => goTo(index)}
            >
              <strong>{pad(index + 1)}</strong>
              {project.shortTitle}
            </button>
          ))}
        </div>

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
    </section>
  );
}
