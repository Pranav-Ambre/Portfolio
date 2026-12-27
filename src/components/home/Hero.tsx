import { ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.content}>
        <h1 id="hero-title">
          <span className={styles.identity}>
            {siteConfig.name}, software developer
          </span>
          <span className={styles.headline}>
            I build full-stack web applications with practical AI features.
          </span>
        </h1>

        <p className={styles.intro}>
          Information Technology student in Pune, working with React, Node.js
          and Java.
        </p>

        <div className={styles.actions}>
          <Link href="/projects" className="button button-primary">
            View projects
          </Link>
          <Link href="/contact" className="button">
            Contact me
          </Link>
          <a
            href={siteConfig.resumeUrl}
            className="button"
            download="Pranav-Ambre-Resume.pdf"
          >
            <Download size={18} aria-hidden="true" />
            Download resume
          </a>
        </div>

        <ul className={styles.social}>
          {siteConfig.social.map(({ label, href }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.portrait}>
        <Image
          src="/images/pranav.jpg"
          alt="Portrait of Pranav Ambre"
          width={1023}
          height={1280}
          sizes="(min-width: 64rem) 32rem, (min-width: 26rem) 26rem, 100vw"
          preload
        />
      </div>
    </section>
  );
}
