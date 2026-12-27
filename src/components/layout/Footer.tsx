import Link from "next/link";
import { navItems, siteConfig } from "@/data/site";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.name}>{siteConfig.name}</p>

        <nav aria-label="Footer">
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

        <ul className={styles.list}>
          <li>
            <a href={`mailto:${siteConfig.email}`} className={styles.link}>
              {siteConfig.email}
            </a>
          </li>
          {siteConfig.social.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className={styles.link} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            </li>
          ))}
        </ul>

        <p className={styles.copy}>
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}