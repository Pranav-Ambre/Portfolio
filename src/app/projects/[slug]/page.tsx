import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectLinks from "@/components/projects/ProjectLinks";
import { caseStudies } from "@/data/caseStudies";
import { projects } from "@/data/projects";
import styles from "./CaseStudy.module.scss";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Only the slugs listed here exist; any other address returns "not found".
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return { title: project?.title, description: project?.description };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  const study = caseStudies.find((item) => item.slug === slug);

  if (!project || !study) notFound();

  const sampleSections = [
    { title: "Problem", text: study.problem },
    { title: "Solution", text: study.solution },
    { title: "My contribution", text: study.contribution },
    { title: "Challenges", text: study.challenges },
  ];

  return (
    <main className={styles.page}>
      <Link href="/projects" className={styles.back}>
        <ArrowLeft size={18} aria-hidden="true" />
        All projects
      </Link>

      <h1>{project.title}</h1>
      <p className={styles.overview}>{study.overview}</p>
      <ProjectLinks project={project} showCaseStudy={false} />

      <Image
        src={project.image}
        alt={`${project.title} screenshot`}
        width={1600}
        height={1000}
        sizes="(min-width: 55rem) 52rem, 100vw"
        className={styles.image}
      />

      {sampleSections.map(({ title, text }) => (
        <section key={title} className={styles.section}>
          <h2 className={styles.heading}>{title}</h2>
          <p>{text}</p>
          <p className={styles.note}>Sample text, to be replaced.</p>
        </section>
      ))}

      <section className={styles.section}>
        <h2 className={styles.heading}>Key features</h2>
        <ul>
          {study.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.heading}>Technologies used</h2>
        <p>{project.tech.join(" · ")}</p>
      </section>
    </main>
  );
}
