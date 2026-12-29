import { ArrowUpRight, Code, ExternalLink } from "lucide-react";
import Link from "next/link";
import { caseStudies } from "@/data/caseStudies";
import type { Project } from "@/data/projects";
import styles from "./ProjectLinks.module.scss";

interface ProjectLinksProps {
  project: Project;
  showCaseStudy?: boolean;
}

export default function ProjectLinks({
  project,
  showCaseStudy = true,
}: ProjectLinksProps) {
  const { slug, liveUrl, repoUrl } = project;

  const hasCaseStudy =
    showCaseStudy && caseStudies.some((study) => study.slug === slug);

  return (
    <div className={styles.wrapper}>
      <div className={styles.links}>
        {hasCaseStudy && (
          <Link href={`/projects/${slug}`} className={styles.primaryLink}>
            Case study
            <ArrowUpRight size={15} />
          </Link>
        )}

        {liveUrl && (
          <a
            href={liveUrl}
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live demo
            <ExternalLink size={14} />
          </a>
        )}

        {repoUrl && (
          <a
            href={repoUrl}
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Code
            <Code size={14} />
          </a>
        )}
      </div>
    </div>
  );
}
