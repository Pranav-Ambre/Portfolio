import type { Metadata } from "next";
import { Mail, ExternalLink, Download } from "lucide-react";

import ContactForm from "@/components/contact/ContactForm";
import styles from "@/components/contact/Contact.module.scss";
import { siteConfig } from "@/data/site";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Pranav Ambre for internships, collaborations and development opportunities.",
};

const contactLinks = [
  {
    label: "EMAIL",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "GITHUB",
    value: "github.com/Pranav-Ambre",
    href: "https://github.com/Pranav-Ambre",
    icon: FaGithub,
    external: true,
  },
  {
    label: "LINKEDIN",
    value: "LinkedIn Profile",
    href: "https://www.linkedin.com/in/pranav-ambre-",
    icon: FaLinkedin,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>CONTACT</span>

        <h1>LET&apos;S BUILD SOMETHING IMPACTFUL.</h1>

        <p>
          Whether you&apos;re hiring for software engineering or AI internships,
          exploring a freelance product build, or want to discuss an idea — feel
          free to send a message below.
        </p>
      </header>

      <div className={styles.layout}>
        <div className={styles.sidebar}>
          <section className={styles.contactCard}>
            <h2>Direct Channels</h2>

            <div className={styles.contactList}>
              {contactLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={styles.contactItem}
                  >
                    <span className={styles.contactLabel}>{item.label}</span>

                    <span className={styles.contactValue}>
                      {item.value}
                      <Icon size={14} />
                      {item.external && <ExternalLink size={13} />}
                    </span>
                  </a>
                );
              })}
            </div>

            <div className={styles.resumeArea}>
              <a
                href={siteConfig.resumeUrl}
                download
                className={styles.resumeButton}
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>
          </section>
        </div>

        <section className={styles.formCard}>
          <div className={styles.formHeading}>
            <span className={styles.eyebrow}>GET IN TOUCH</span>
            <h2>Send a Message</h2>
            <p>
              Have an opportunity or an interesting idea? Let's start a
              conversation.
            </p>
          </div>

          <ContactForm />
        </section>
      </div>
    </main>
  );
}
