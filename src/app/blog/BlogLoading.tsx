"use client";

import { useEffect, useState } from "react";
import StarfieldBackground from "./starfield";

const messages = [
  "Even neurons need time to dream.",
  "Rendering thoughts into light...",
  "Tuning the frequencies of reason.",
  "Humming in the background of your mind.",
  "Awaiting a spark of inference...",
  "Polishing the pixels of perception.",
  "Rewiring short-term memory...",
  "Inhaling context, exhaling clarity.",
  "Shaping abstract into substance.",
  "Reactivating dormant synapses...",
  "Holding still until meaning forms.",
];

// Card heights for the bento skeleton: mixed, like real portrait and landscape covers
const columns = [
  [300, 420, 270],
  [460, 280, 340],
  [270, 360, 430],
];

function Shimmer({ className = "" }: { className?: string }) {
  return <div className={`skeleton-shimmer rounded-2xl border border-white/10 ${className}`} />;
}

export default function BlogLoading({ variant }: { variant: "list" | "post" }) {
  // Picked after mount: choosing during render gave the server and browser different quotes
  const [quote, setQuote] = useState<string | null>(null);
  useEffect(() => {
    setQuote(messages[Math.floor(Math.random() * messages.length)]!);
  }, []);

  return (
    <div role="status" aria-live="polite" className="relative min-h-screen bg-black px-6 pt-20 pb-20 text-white">
      <StarfieldBackground />
      <span className="sr-only">Loading…</span>

      <div className="relative z-10 mx-auto max-w-7xl">
        {variant === "list" ? (
          <>
            <div className="mb-16 text-center">
              <h1 className="text-6xl sm:text-7xl font-bold tracking-wide bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent">
                Ephemeris
              </h1>
              <p
                aria-hidden="true"
                className={`mt-3 min-h-6 text-sm sm:text-base italic text-white/60 transition-opacity duration-700 ${quote ? "opacity-100" : "opacity-0"}`}
              >
                {quote}
              </p>
            </div>
            <Shimmer className="h-[440px] md:h-[600px] rounded-3xl" />
            <div className="mt-16 md:mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {columns.map((col, c) => (
                // Only the first column on phones, two on tablets, three on desktop
                <div key={c} className={`flex flex-col gap-5 ${c === 1 ? "hidden sm:flex" : c === 2 ? "hidden lg:flex" : ""}`}>
                  {col.map((h, i) => (
                    <div key={i} style={{ height: h }}>
                      <Shimmer className="h-full w-full" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="mx-auto max-w-3xl">
            <Shimmer className="h-[50vh] rounded-3xl" />
            <p
              aria-hidden="true"
              className={`mt-10 min-h-6 text-center italic text-white/60 transition-opacity duration-700 ${quote ? "opacity-100" : "opacity-0"}`}
            >
              {quote}
            </p>
            <div className="mt-10 space-y-4">
              {[100, 96, 92, 98, 70, 95, 88, 60].map((w, i) => (
                <div key={i} className="skeleton-shimmer h-4 rounded-full" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
