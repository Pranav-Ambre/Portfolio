import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import styles from "./ContactCta.module.scss";

export default function ContactCta() {
  return (
    <section className={styles.section} aria-labelledby="contact-cta-title">
      <h2 id="contact-cta-title">Let’s work together</h2>
      <p className={styles.text}>
        Have an internship, job opportunity or project in mind? I’d be glad to
        hear from you.
      </p>

      <div className={styles.actions}>
        <Link href="/contact" className="button button-primary">
          Contact me
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <a href={`mailto:${siteConfig.email}`} className="button">
          <Mail size={18} aria-hidden="true" />
          Email me
        </a>
      </div>
    </section>
  );
}
