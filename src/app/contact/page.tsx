import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import styles from "@/components/contact/Contact.module.scss";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <main>
      <h1>Get in touch</h1>
      <p>
        Have an internship, job opportunity or project in mind? Send me a
        message.
      </p>

      <div className={styles.layout}>
        <ul className={styles.details}>
          <li>
            <span>Email</span>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </li>
          {siteConfig.social.map(({ label, href }) => (
            <li key={label}>
              <span>{label}</span>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {href.replace(/^https:\/\/(www\.)?/, "")}
              </a>
            </li>
          ))}
        </ul>

        <ContactForm />
      </div>
    </main>
  );
}
