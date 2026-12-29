import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import styles from "./AboutIntro.module.scss";

export default function AboutIntro() {
  return (
    <section className={styles.intro} aria-labelledby="about-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>ABOUT ME</span>

          <h1 id="about-heading">
            A developer focused on building
            <span> meaningful digital experiences.</span>
          </h1>
        </div>

        <div className={styles.content}>
          <div className={styles.mainText}>
            <p>
              I&apos;m Pranav Ambre, an Information Technology student and
              developer based in Pune, India. I enjoy building full-stack web
              applications and exploring how artificial intelligence can solve
              practical problems.
            </p>

            <p>
              My approach to development is centred around continuous learning,
              problem-solving, and turning ideas into useful, reliable products.
              I enjoy experimenting with technologies and working on projects
              that challenge me to grow as an engineer.
            </p>
            <div className={styles.actions}>
              <a
                href="/Pranav-Ambre-Resume.pdf"
                download="Pranav-Ambre-Resume.pdf"
                className={styles.primaryButton}
              >
                <Download size={16} />
                Download Resume
              </a>

              <Link href="/contact" className={styles.secondaryButton}>
                Get in Touch
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <aside className={styles.profile}>
            <div className={styles.profileItem}>
              <span>LOCATION</span>
              <strong>Pune, India</strong>
            </div>

            <div className={styles.profileItem}>
              <span>EDUCATION</span>
              <strong>B.E. Information Technology</strong>
            </div>

            <div className={styles.profileItem}>
              <span>INTERESTS</span>
              <strong>Full Stack Development & AI</strong>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
