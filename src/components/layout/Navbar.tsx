"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type KeyboardEvent } from "react";
import { navItems, siteConfig } from "@/data/site";
import styles from "./Navbar.module.scss";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setIsOpen(false);
  }

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape" && isOpen) {
      setIsOpen(false);
      toggleRef.current?.focus();
    }
  };

  const renderLinks = () =>
    navItems.map(({ label, href }) => (
      <li key={href}>
        <Link
          href={href}
          className={styles.link}
          aria-current={isActive(href) ? "page" : undefined}
          onClick={() => setIsOpen(false)}
        >
          {label}
        </Link>
      </li>
    ));

  return (
    <header className={styles.header} onKeyDown={handleKeyDown}>
      <nav className={styles.nav} aria-label="Main navigation">
        <Link
          href="/"
          className={styles.brand}
          onClick={() => setIsOpen(false)}
        >
          <span className={styles.brandMark} aria-hidden="true" />
          <span>{siteConfig.name}</span>
        </Link>

        <ul className={styles.desktopMenu}>{renderLinks()}</ul>

        <Link
          href="/contact"
          className={styles.contactButton}
          onClick={() => setIsOpen(false)}
        >
          Let&apos;s Talk
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls="main-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? (
            <X size={21} aria-hidden="true" />
          ) : (
            <Menu size={21} aria-hidden="true" />
          )}
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id="main-menu"
              className={styles.mobileMenu}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
                ease: "easeOut",
              }}
            >
              <ul>{renderLinks()}</ul>

              <Link
                href="/contact"
                className={styles.mobileContact}
                onClick={() => setIsOpen(false)}
              >
                Let&apos;s Talk
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
