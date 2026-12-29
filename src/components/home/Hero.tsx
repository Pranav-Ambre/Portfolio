import { ArrowUpRight, Mail, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroGrid}>
        {/* LEFT: INTRODUCTION */}
        <div className={styles.introduction}>
          <div className={styles.introContent}>
            <p className={styles.greeting}>HEY, I&apos;M</p>

            <h1 id="hero-title" className={styles.name}>
              PRANAV<span>.</span>
            </h1>

            <p className={styles.role}>FULL STACK DEVELOPER</p>

            <p className={styles.description}>
              I build modern web applications and explore the possibilities of
              AI to create meaningful digital experiences.
            </p>

            {/* SOCIAL LINKS */}
            <div className={styles.social}>
              <a
                href={
                  siteConfig.social.find((item) =>
                    item.label.toLowerCase().includes("github"),
                  )?.href || "https://github.com/Pranav-Ambre"
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <FaGithub size={20} />
              </a>

              <a
                href={
                  siteConfig.social.find((item) =>
                    item.label.toLowerCase().includes("linkedin"),
                  )?.href || "#"
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href="mailto:pranavambre9579@gmail.com"
                aria-label="Email"
                title="Email"
              >
                <Mail size={20} />
              </a>
            </div>

            {/* ACTION BUTTONS */}
            <div className={styles.actions}>
              <Link href="/projects" className={styles.primaryButton}>
                Explore my work
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>

              <Link href="/contact" className={styles.secondaryButton}>
                Let&apos;s connect
              </Link>

              <a
                href="/Pranav-Ambre-Resume.pdf"
                download="Pranav-Ambre-Resume.pdf"
                className={styles.resumeButton}
              >
                <Download size={17} aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </div>
        </div>

        {/* CENTER: PORTRAIT */}
        <div className={styles.visual}>
          <div className={styles.portrait}>
            <Image
              src="/images/pranav.webp"
              alt="Portrait of Pranav Ambre"
              width={1023}
              height={1280}
              sizes="(min-width: 64rem) 27rem, (min-width: 40rem) 50vw, 85vw"
              preload
            />
          </div>

          <span className={styles.portraitCaption}>
            DEVELOPER <span>/</span> CREATOR
          </span>
        </div>

        {/* RIGHT: APPROACH */}
        <div className={styles.approach}>
          <div className={styles.approachContent}>
            <h2>
              BUILD<span>.</span>
              <br />
              CREATE<span>.</span>
              <br />
              INNOVATE<span>.</span>
            </h2>

            <p className={styles.location}>BASED IN MAHARASHTRA, INDIA</p>
          </div>
        </div>
      </div>
    </section>
  );
}
