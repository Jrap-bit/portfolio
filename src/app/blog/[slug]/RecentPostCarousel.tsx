"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import type { BlogPostPreview } from "~/lib/getAllPostPreviews";
import BlogPreview from "../BlogPreview";

// Three cards visible, sliding one at a time through up to six recent posts

interface RecentPostsCarouselProps {
  posts: BlogPostPreview[];
  isLoading?: boolean;
  isError?: boolean;
}

const arrow =
  "flex size-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white/40 hover:text-white disabled:opacity-25 disabled:pointer-events-none";

// 85% on phones so the next card peeks in; exactly a third (minus gaps) from sm up
const slot = "w-[85%] shrink-0 snap-start sm:w-[calc((100%-2rem)/3)]";

export default function RecentPostsCarousel({ posts, isLoading = false, isError = false }: RecentPostsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const items = posts.slice(0, 6);

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync, items.length]);

  const slide = (dir: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };

  const header = (
    <div className="mb-6 flex items-end justify-between gap-4">
      <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight">Recent Posts</h2>
      {items.length > 3 && (
        <div className="hidden sm:flex gap-2">
          <button type="button" aria-label="Previous posts" className={arrow} disabled={atStart} onClick={() => slide(-1)}>
            <FiChevronLeft />
          </button>
          <button type="button" aria-label="Next posts" className={arrow} disabled={atEnd} onClick={() => slide(1)}>
            <FiChevronRight />
          </button>
        </div>
      )}
    </div>
  );

  if (isLoading) {
    return (
      <section className="mt-20 w-full text-white">
        {header}
        <div className="flex gap-4 overflow-hidden">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`${slot} skeleton-shimmer h-[300px] rounded-2xl border border-white/10`} />
          ))}
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="mt-20 w-full text-white">
        {header}
        <p className="text-sm italic text-neutral-400">Could not load recent posts.</p>
      </section>
    );
  }

  if (items.length === 0) return null;

  return (
    <section className="mt-20 w-full text-white">
      {header}
      <div
        ref={trackRef}
        onScroll={sync}
        className="cert-carousel-track -mb-6 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pt-2 pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {items.map((post, idx) => (
          <div key={post.slug} className={slot}>
            <BlogPreview post={post} idx={idx} uniform />
          </div>
        ))}
      </div>
    </section>
  );
}
