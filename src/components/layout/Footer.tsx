import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";

import { navItems, siteConfig } from "@/data/site";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* MAIN FOOTER */}
        <div className={styles.main}>
          {/* BRAND / ABOUT */}
          <div className={styles.brand}>
            <Link href="/" className={styles.name}>
              {siteConfig.name}
            </Link>

            <p className={styles.description}>
              Full Stack Developer and IT student passionate about building
              modern web applications and exploring AI to create meaningful
              digital experiences.
            </p>
          </div>

          {/* NAVIGATION */}
          <div className={styles.navigation}>
            <h3 className={styles.columnTitle}>NAVIGATION</h3>

            <nav aria-label="Footer navigation">
              <ul className={styles.list}>
                {navItems.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className={styles.link}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* CONNECT */}
          <div className={styles.connect}>
            <h3 className={styles.columnTitle}>CONNECT</h3>

            <ul className={styles.list}>
              {siteConfig.social.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className={styles.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}

              <li>
                <a href={`mailto:${siteConfig.email}`} className={styles.link}>
                  Email
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>

          <Link href="/#top" className={styles.backToTop}>
            Back to top
            <ArrowUp size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
