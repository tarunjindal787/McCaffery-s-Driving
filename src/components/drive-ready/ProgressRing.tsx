"use client";

import { useEffect, useState } from "react";

export default function ProgressRing({
  pct,
  size = 108,
  stroke = 10,
}: {
  pct: number;
  size?: number;
  stroke?: number;
}) {
  const [animated, setAnimated] = useState(false);
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated ? pct / 100 : 0) * circumference;

  // The global prefers-reduced-motion rule in globals.css already zeroes out
  // this transition's duration, so no need to branch on it here — just
  // trigger the animated state on the next frame either way.
  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimated(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--line-on-cream)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--green)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.16,1,0.3,1)" }}
      />
    </svg>
  );
}
