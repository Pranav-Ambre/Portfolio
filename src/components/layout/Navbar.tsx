"use client";

import { Menu, X } from "lucide-react";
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

  // Close the menu whenever the page changes (including back/forward).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setIsOpen(false);
  }

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && isOpen) {
      setIsOpen(false);
      toggleRef.current?.focus();
    }
  };
  const links = navItems.map(({ label, href }) => (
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
      <nav className={styles.nav} aria-label="Main">
        <Link
          href="/"
          className={styles.brand}
          onClick={() => setIsOpen(false)}
        >
          {siteConfig.name}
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
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <ul className={styles.desktopMenu}>{links}</ul>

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
              <ul>{links}</ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
