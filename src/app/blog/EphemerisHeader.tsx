// components/EphemerisHeader.tsx
"use client";

import { useReducedMotion, useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";
import FancyText from "~/app/portfolio/Fancytext";

// Four-point star used at the ends of the tagline rules
function Spark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className={`size-2.5 fill-white/70 ${className}`}>
      <path d="M6 0 C6.4 4 8 5.6 12 6 C8 6.4 6.4 8 6 12 C5.6 8 4 6.4 0 6 C4 5.6 5.6 4 6 0Z" />
    </svg>
  );
}

export default function EphemerisHeader() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 1], [1, 0.7, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

  return (
    <div ref={ref} className="relative isolate mb-16">
      {/* An ephemeris charts where celestial bodies will be: a faint tilted orbit with one travelling light */}
      <svg
        aria-hidden="true"
        viewBox="-300 -300 600 600"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[min(44rem,120vw)] -translate-x-1/2 -translate-y-[56%]"
      >
        <g transform="rotate(-12)">
          <ellipse rx="270" ry="70" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="1" />
          <ellipse rx="200" ry="52" fill="none" stroke="rgb(255 255 255 / 0.07)" strokeWidth="1" strokeDasharray="1 5" />
          {/* the light travels along the outer orbit; parked on it when motion is reduced */}
          <g transform={reduce ? "translate(270 0)" : undefined}>
            <circle r="7" fill="oklch(0.85 0.1 220 / 0.2)" />
            <circle r="2.5" fill="oklch(0.92 0.07 220)" />
            {!reduce && (
              <animateMotion dur="48s" repeatCount="indefinite" path="M 270 0 A 270 70 0 1 1 -270 0 A 270 70 0 1 1 270 0" />
            )}
          </g>
        </g>
      </svg>

      <motion.h1
        style={{ y, opacity, scale }}
        className="text-center font-display text-[4.5rem] leading-none sm:text-8xl md:text-[8.5rem] font-bold tracking-[-0.045em] text-white"
      >
        {/* Same cursor-following colour highlight as the portfolio name */}
        <FancyText text="Ephemeris" />
      </motion.h1>

      <motion.div style={{ opacity }} className="mt-5 flex items-center justify-center gap-3 px-4">
        <Spark />
        <span aria-hidden="true" className="h-px w-10 sm:w-20 bg-gradient-to-r from-transparent to-white/40" />
        <p className="text-sm sm:text-base italic text-white/75">from the edges of memory and thought</p>
        <span aria-hidden="true" className="h-px w-10 sm:w-20 bg-gradient-to-l from-transparent to-white/40" />
        <Spark />
      </motion.div>
    </div>
  );
}
