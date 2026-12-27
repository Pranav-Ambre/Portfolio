import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { education } from "@/data/education";
import styles from "./AboutPreview.module.scss";

export default function AboutPreview() {
  return (
    <section className={styles.section} aria-labelledby="about-preview-title">
      <div>
        <h2 id="about-preview-title">About me</h2>
        <p>
          I’m an Information Technology engineering student who came to the
          degree through a diploma in IT. I enjoy building web applications that
          solve real problems, from live queue tracking to AI-powered chat, and
          I’ve worked with Java and Python as a full-stack development intern.
        </p>
        <Link href="/about" className={styles.more}>
          More about me
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>

      <ul className={styles.list}>
        {education.map(({ course, institution, period, score }) => (
          <li key={course} className={styles.item}>
            <h3 className={styles.course}>{course}</h3>
            <p className={styles.institution}>{institution}</p>
            <p className={styles.meta}>
              <span>{period}</span>
              <strong>{score}</strong>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
