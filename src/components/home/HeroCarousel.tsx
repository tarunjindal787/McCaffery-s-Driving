"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import ParallaxImage from "@/components/ParallaxImage";
import { images } from "@/lib/images";

const slides = [
  {
    image: images.licenceDay,
    objectPosition: "60% 32%",
    caption: "Your first solo drive starts here.",
  },
  {
    image: images.instructorTestPrep,
    objectPosition: "50% 30%",
    caption: "Not sure where to start? Explore Drive Ready first.",
  },
  {
    image: images.countryRoadSunset,
    objectPosition: "50% 50%",
    caption: "We teach where you actually drive — Emu Plains, Penrith and the Lower Mountains.",
  },
];

export default function HeroCarousel({
  className = "",
  sizes = "100vw",
}: {
  className?: string;
  sizes?: string;
}) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5500);
    return () => clearInterval(id);
  }, [reducedMotion]);

  const slide = slides[index];

  return (
    <div className={`relative ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.5 }}
          className="absolute inset-0"
        >
          <ParallaxImage
            src={slide.image.src}
            alt={slide.image.alt}
            className="h-full w-full"
            objectPosition={slide.objectPosition}
            priority={index === 0}
            strength={18}
            sizes={sizes}
          />
        </motion.div>
      </AnimatePresence>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-charcoal/50 to-transparent"
        aria-hidden="true"
      />

      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.3 }}
          className="absolute bottom-10 left-4 right-4 font-warm-display text-sm font-semibold text-cream md:left-6 md:right-6"
        >
          {slide.caption}
        </motion.p>
      </AnimatePresence>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((s, i) => (
          <button
            key={s.caption}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1} of ${slides.length}`}
            aria-current={i === index}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-6 bg-cream" : "w-1.5 bg-cream/50 hover:bg-cream/75"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
