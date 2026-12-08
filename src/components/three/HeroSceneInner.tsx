"use client";

import { useEffect, useState } from "react";
import HeroScene from "./HeroScene";
import HeroStatic from "./HeroStatic";

export default function HeroSceneInner() {
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reducedMotion ? <HeroStatic /> : <HeroScene />;
}
