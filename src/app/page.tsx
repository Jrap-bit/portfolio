"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";

const VantaNetBackground = dynamic(() => import("~/app/_components/VantaNetBackground"), {
  ssr: false,
});
const VantaFogBackground = dynamic(() => import("~/app/_components/VantaFogBackground"), {
  ssr: false,
});

const half =
  "group relative isolate flex flex-1 items-center justify-center overflow-hidden text-white outline-none transition-[flex-grow] duration-700 ease-[var(--ease-out-expo)] md:hover:flex-[1.6] md:focus-visible:flex-[1.6] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/70";

function Label({ text }: { text: string }) {
  return (
    <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 py-2 text-sm font-medium backdrop-blur-md transition-colors duration-500 group-hover:border-white/60 group-hover:bg-white/15">
      {text}
      <ArrowRight
        className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
        aria-hidden="true"
      />
    </span>
  );
}

export default function Home() {
  return (
    <main className="relative flex h-svh w-full flex-col md:flex-row overflow-hidden bg-ink">
      <h1 className="sr-only">Parjanya Pandey</h1>

      {/* Portfolio */}
      <Link href="/portfolio" className={half}>
        <div className="absolute inset-0 -z-20">
          <VantaNetBackground />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,oklch(0.14_0.012_255/0.92)_0%,oklch(0.32_0.12_245/0.82)_55%,oklch(0.55_0.13_215/0.75)_100%)] transition-opacity duration-700 group-hover:opacity-85"
        />
        <div className="flex flex-col items-center px-6 text-center">
          <h2 className="font-display text-[2.25rem] leading-[1.05] sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-balance">
            What I’ve Been Up To
          </h2>
          <p className="mt-4 max-w-[34ch] text-base md:text-lg leading-relaxed text-white/80 text-pretty">
            A portfolio grounded in curiosity, precision, and intent.
          </p>
          <Label text="Portfolio" />
        </div>
      </Link>

      {/* Hairline between the halves: horizontal when stacked, vertical side by side */}
      <div
        aria-hidden="true"
        className="relative z-30 h-px w-full md:h-full md:w-px bg-gradient-to-r md:bg-gradient-to-b from-transparent via-white/40 to-transparent pointer-events-none"
      />

      {/* Blog */}
      <Link href="/blog" className={half}>
        <div className="absolute inset-0 -z-20">
          <VantaFogBackground />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(225deg,oklch(0.14_0.012_255/0.85)_0%,oklch(0.38_0.15_300/0.7)_55%,oklch(0.6_0.15_355/0.6)_100%)] transition-opacity duration-700 group-hover:opacity-85"
        />
        <div className="flex flex-col items-center px-6 text-center">
          <h2 className="font-display text-[2.25rem] leading-[1.05] sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-balance">
            Thoughts That Don’t Sit Still
          </h2>
          <p className="mt-4 max-w-[34ch] text-base md:text-lg leading-relaxed text-white/80 text-pretty">
            Not everything needs a deadline
          </p>
          <Label text="Blog" />
        </div>
      </Link>
    </main>
  );
}
