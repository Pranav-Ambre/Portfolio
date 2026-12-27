"use client";

import { motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

let hasLoaded = false;

export default function Template({
  children,
}: Readonly<{ children: ReactNode }>) {
  // The first visit is not faded, so the server-rendered page shows immediately.
  const [shouldFade] = useState(() => hasLoaded);

  useEffect(() => {
    hasLoaded = true;
  }, []);

  return (
    <motion.div
      initial={shouldFade ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  );
}
