"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  useEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        lerp: 0.2, // Higher follows the wheel faster (default is 0.1).
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
      });
      const update = (time: number) => lenis.raf(time * 1000);

      // Run Lenis on GSAP's clock so scroll animations stay in step.
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(update);

      return () => {
        gsap.ticker.remove(update);
        lenis.destroy();
      };
    });

    return () => media.revert();
  }, []);

  return null;
}
