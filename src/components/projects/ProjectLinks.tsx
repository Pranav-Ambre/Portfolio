import { Code, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";
import styles from "./ProjectLinks.module.scss";

interface ProjectLinksProps {
  project: Project;
}

export default function ProjectLinks({ project }: ProjectLinksProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.links}>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo
            <ExternalLink size={14} />
          </a>
        )}

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <Code size={14} />
          </a>
        )}
      </div>
    </div>
  );
}
