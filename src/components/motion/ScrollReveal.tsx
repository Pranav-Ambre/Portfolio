"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Only sections below the screen are hidden, so visible content never flashes.
      const sections = gsap.utils
        .toArray<HTMLElement>("main section")
        .filter(
          (section) => section.getBoundingClientRect().top > window.innerHeight,
        );

      sections.forEach((section) => {
        gsap.from(section, {
          autoAlpha: 0,
          y: 20,
          duration: 0.35,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: { trigger: section, start: "top 96%", once: true },
        });
      });

      // Filters can change the page height, which moves the trigger points.
      const refresh = gsap
        .delayedCall(0.2, () => ScrollTrigger.refresh())
        .pause();
      const observer = new ResizeObserver(() => refresh.restart(true));
      observer.observe(document.body);

      return () => {
        observer.disconnect();
        refresh.kill();
      };
    });

    return () => media.revert();
  }, [pathname]);

  return null;
}
