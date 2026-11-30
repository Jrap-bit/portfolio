"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiRss } from "react-icons/fi";

const quotes = [
  "This blog drifts like stardust — ephemeral, luminous, gone.",
  "Thoughts archived in ether, not ink.",
  "Each post, a fallen feather from the cosmos.",
  "Some memories stay warm only when read.",
  "Between silence and starlight, words linger.",
];

interface FooterProps {
  wordCount: number;
  // "post" keeps the post page's own word-count line and links the name back to the blog
  variant?: "list" | "post";
}

export default function Footer({ wordCount, variant = "list" }: FooterProps) {
  // Picked after mount so the server and browser render the same HTML
  const [quote, setQuote] = useState("");
  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)] ?? "");
  }, []);

  const words = wordCount.toLocaleString();
  const currentYear = new Date().getFullYear();

  const name = (
    <span className="font-display text-xl font-semibold tracking-tight text-white">Ephemeris</span>
  );

  return (
    <footer className="relative mt-16 px-4 md:px-8 pb-12 text-white">
      {/* Planet-edge horizon instead of a flat divider */}
      {/* Fixed, very wide ellipse so the curve stays gentle on every screen; the mask fades its ends instead of clipping */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mx-4 md:-mx-8 h-40 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent),linear-gradient(to_bottom,transparent,black_45%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]"
      >
        <div className="absolute left-1/2 top-12 h-[1200px] w-[2600px] -translate-x-1/2 rounded-[50%] border-t border-white/25 shadow-[0_-24px_70px_-16px_oklch(0.7_0.12_240/0.4)]" />
      </div>

      <div className="mx-auto max-w-6xl">
        <p
          className={`mx-auto min-h-[2lh] max-w-2xl text-balance text-center font-display text-2xl sm:text-3xl italic leading-snug text-white/85 transition-opacity duration-1000 ${quote ? "opacity-100" : "opacity-0"}`}
        >
          {quote}
        </p>

        <div className="mt-14 flex flex-col items-center gap-6 border-t border-white/10 pt-8 text-sm text-white/60 md:flex-row md:justify-between">
          <div className="flex flex-col items-center gap-1 md:items-start">
            {variant === "post" ? (
              <Link href="/blog" className="transition-opacity hover:opacity-80">
                {name}
              </Link>
            ) : (
              name
            )}
            <span className="italic">from the edges of memory and thought</span>
          </div>

          <span className="text-white/70">
            {variant === "post" ? `${words} words in — quitting already?` : `${words} words written`}
          </span>

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-5">
            <Link
              href="/blog/feed.xml"
              target="_blank"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 px-3.5 py-1.5 text-white/80 transition-colors hover:border-white/40 hover:text-white"
            >
              <FiRss className="size-3.5" aria-hidden="true" /> RSS Feed
            </Link>
            <span>© {currentYear} Parjanya. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
