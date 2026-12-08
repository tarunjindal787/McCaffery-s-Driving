"use client";

import { motion } from "motion/react";
import { type ReactNode } from "react";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09 },
  },
};

const line = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function AnimatedHeadline({
  lines,
  className = "",
}: {
  lines: ReactNode[];
  className?: string;
}) {
  return (
    <motion.h1
      initial="hidden"
      animate="show"
      variants={container}
      className={className}
    >
      {lines.map((l, i) => (
        <motion.span key={i} variants={line} className="block overflow-hidden">
          {l}
        </motion.span>
      ))}
    </motion.h1>
  );
}
