import { ArrowUpRight, Code, ExternalLink } from "lucide-react";
import Link from "next/link";
import { caseStudies } from "@/data/caseStudies";
import type { Project } from "@/data/projects";
import styles from "./ProjectLinks.module.scss";

interface ProjectLinksProps {
  project: Project;
  showCaseStudy?: boolean;
}

export default function ProjectLinks({ project, showCaseStudy = true }: ProjectLinksProps) {
  const { slug, liveUrl, repoUrl, isSample } = project;
  const hasCaseStudy = showCaseStudy && caseStudies.some((study) => study.slug === slug);

  return (
    <div className={styles.wrapper}>
      {(hasCaseStudy || liveUrl || repoUrl) && (
        <div className={styles.links}>
          {hasCaseStudy && (
            <Link href={`/projects/${slug}`} className="button button-primary">
              Case study
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
          {liveUrl && (
            <a href={liveUrl} className="button" target="_blank" rel="noopener noreferrer">
              Live demo
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          )}
          {repoUrl && (
            <a href={repoUrl} className="button" target="_blank" rel="noopener noreferrer">
              Code
              <Code size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      {isSample && (
        <p className={styles.note}>
          {liveUrl || repoUrl ? "Sample image and links" : "Sample image"}, to be replaced.
        </p>
      )}
    </div>
  );
}