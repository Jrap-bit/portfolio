// app/blog/FeaturedPost.tsx
'use client';

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate } from "~/lib/utils";
import { accentFromImage, NEUTRAL_ACCENT } from "~/lib/imageAccent";
import { MotionDiv } from "~/components/MotionWrapper";
import type { BlogPostPreview } from "~/lib/getAllPostPreviews";
import { useState, useEffect } from "react";

export default function FeaturedPost({ post }: { post: BlogPostPreview }) {
  const [blurDataURL, setBlurDataURL] = useState<string | null>(null);
  const [accent, setAccent] = useState(NEUTRAL_ACCENT);

  // Featured post is always above the fold — fetch blur hash immediately on mount
  useEffect(() => {
    if (!post.coverImage) return;

    const coverKey = post.coverImage.startsWith("/")
      ? post.coverImage.split("/").pop()!
      : post.coverImage;

    fetch(`/api/blur-hash?url=${encodeURIComponent(coverKey)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.base64) setBlurDataURL(data.base64);
      })
      .catch(() => {});
  }, [post.coverImage]);

  return (
    <Link href={`/blog/${post.slug}`} className="group block rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60">
      <MotionDiv
        initial={{ y: 24 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ ["--accent" as string]: accent }}
        className="relative overflow-hidden rounded-3xl border border-[color-mix(in_oklab,var(--accent)_20%,transparent)] bg-black/50 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.95)] transition-[border-color,box-shadow] duration-500 group-hover:border-[color-mix(in_oklab,var(--accent)_55%,transparent)] group-hover:shadow-[0_50px_90px_-40px_color-mix(in_oklab,var(--accent)_40%,transparent)]"
      >
        {post.coverImage && (
          <div className="relative">
            <div className="animate-cover-drift">
              <Image
              src={post.coverImage}
              alt={post.title}
              width={1600}
              height={800}
              className="w-full h-[440px] md:h-[600px] object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.02]"
              priority
              onLoad={(e) => {
                const a = accentFromImage(e.currentTarget);
                if (a) setAccent(a);
              }}
              {...(blurDataURL
                ? { placeholder: "blur", blurDataURL }
                : {})}
            />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_oklab,var(--accent)_20%,rgb(0_0_0/0.92))_0%,color-mix(in_oklab,var(--accent)_10%,rgb(0_0_0/0.35))_50%,transparent_100%)]" />
            <span
              aria-hidden="true"
              className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              <ArrowUpRight className="size-5" />
            </span>
          </div>
        )}

        <div className="absolute inset-0 px-6 py-6 md:px-10 md:py-9 flex flex-col justify-end z-10">
          <p className="self-start inline-flex items-center gap-2 rounded-full border border-[color-mix(in_oklab,var(--accent)_35%,transparent)] bg-black/40 px-3 py-1 text-xs font-medium tracking-wide text-white/85 backdrop-blur-md">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--accent)]" />
            Latest · {formatDate(post.date)} · {post.readTime} min read
          </p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold leading-[1.02] tracking-tight text-white text-balance">
            {post.title}
          </h2>
          <p className="mt-3 max-w-2xl text-base md:text-lg leading-relaxed text-white/80 line-clamp-3">
            {post.excerpt}
          </p>
        </div>
      </MotionDiv>
    </Link>
  );
}