"use client";

import { useEffect, useRef, useState } from "react";
import { Pi } from "lucide-react";
import { motion } from "framer-motion";
import { PI_DIGITS } from "~/lib/constants/pi";

export const PiStreamCard = () => {
  const fullDigits = PI_DIGITS;
  const [visibleDigits, setVisibleDigits] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const iRef = useRef(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const char = fullDigits[iRef.current] ?? "";
      iRef.current = (iRef.current + 1) % fullDigits.length;

      setVisibleDigits((prev) => {
        let nextVisible = prev + char;

        const contentEl = contentRef.current;
        const containerEl = containerRef.current;

        if (contentEl && containerEl) {
          const contentHeight = contentEl.offsetHeight;
          const containerHeight = containerEl.offsetHeight;

          if (contentHeight >= containerHeight) {
            nextVisible = char;
          }
        }

        return nextVisible;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [fullDigits]);

  return (
    <motion.div
      className="panel panel-tint tint-red p-5 text-white overflow-hidden group h-full flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >

      {/* Label */}
      <h3 className="card-title mb-3"><Pi className="size-4 text-tint" aria-hidden="true" />Stream</h3>

      {/* Stream Display */}
      <div
        ref={containerRef}
        className="h-60 lg:h-auto lg:flex-1 lg:min-h-0 overflow-y-auto px-1 scrollbar-thin scrollbar-thumb-white/10 hover:scrollbar-thumb-white/20 relative z-10"
      >
        <div
          ref={contentRef}
          className="font-mono text-lg leading-snug text-tint/90 whitespace-normal break-words"
        >
          <OptimizedDigits text={visibleDigits} isHovered={isHovered} />
        </div>
      </div>
    </motion.div>
  );
};

// Optimized version that doesn't create a span for every digit
const OptimizedDigits = ({ text, isHovered }: { text: string; isHovered: boolean }) => {
  // Only animate the last 20 characters for better performance
  const lastChars = text.slice(-20);
  const previousChars = text.slice(0, -20);
  
  return (
    <>
      <span className="opacity-100">{previousChars}</span>
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {lastChars}
      </motion.span>
    </>
  );
};