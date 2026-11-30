// app/blog/BlogPreview.tsx
'use client';

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { formatDate } from "~/lib/utils";
import { accentFromImage, NEUTRAL_ACCENT } from "~/lib/imageAccent";
import { MotionDiv } from "~/components/MotionWrapper";
import type { BlogPostPreview } from "~/lib/getAllPostPreviews";
import { motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

// Posts without a cover get one of these, so text-only cards still carry colour
const textTints = [
  "from-[oklch(0.32_0.1_240)] to-[oklch(0.2_0.06_265)]",
  "from-[oklch(0.32_0.12_300)] to-[oklch(0.2_0.07_280)]",
  "from-[oklch(0.34_0.11_355)] to-[oklch(0.2_0.07_320)]",
];

const MotionLink = motion.create(Link);

// `uniform` crops every cover to the same height (used by the Recent Posts carousel);
// the blog list leaves it off so covers keep their natural shape in the bento
export default function BlogPreview({ post, idx, uniform = false }: { post: BlogPostPreview; idx: number; uniform?: boolean }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [blurDataURL, setBlurDataURL] = useState<string | null>(null);
  const reduce = useReducedMotion();
  // Accent sampled from the cover once it loads; silver until then
  const [accent, setAccent] = useState(NEUTRAL_ACCENT);

  // Parallax: the cover drifts inside its frame as the card crosses the viewport
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-7%", "7%"]);

  // Hover tilt + light sheen that follows the cursor (mouse only)
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18, mass: 0.4 };
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), spring);
  const sheen = useMotionTemplate`radial-gradient(420px circle at ${useTransform(px, (v) => v * 100)}% ${useTransform(py, (v) => v * 100)}%, color-mix(in oklab, var(--accent) 30%, transparent), transparent 55%)`;

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  // Fetch blur hash lazily once the card comes into view
  useEffect(() => {
    if (!isInView || !post.coverImage) return;

    const coverKey = post.coverImage.startsWith("/")
      ? post.coverImage.split("/").pop()!
      : post.coverImage;

    fetch(`/api/blur-hash?url=${encodeURIComponent(coverKey)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.base64) setBlurDataURL(data.base64);
      })
      .catch(() => {});
  }, [isInView, post.coverImage]);

  const meta = (
    <span className="inline-flex items-center rounded-full border border-[color-mix(in_oklab,var(--accent)_35%,transparent)] bg-black/40 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/85 backdrop-blur-md transition-colors duration-700">
      {formatDate(post.date)} · {post.readTime} min read
    </span>
  );

  const arrow = (
    <span
      aria-hidden="true"
      className="absolute right-3 top-3 z-20 flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white opacity-0 backdrop-blur-md transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:opacity-100 group-focus-visible:opacity-100 -translate-y-1 group-hover:translate-y-0"
    >
      <ArrowUpRight className="size-4" />
    </span>
  );

  return (
    // Starts visible and only slides into place, so the list never depends on the scroll trigger
    <MotionDiv
      ref={ref}
      initial={{ y: 24 }}
      animate={isInView ? { y: 0 } : {}}
      transition={{ duration: 0.7, delay: (idx % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1000 }}
    >
      <MotionLink
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", ["--accent" as string]: accent }}
        href={`/blog/${post.slug}`}
        className="group relative block overflow-hidden rounded-2xl border border-[color-mix(in_oklab,var(--accent)_18%,transparent)] bg-white/[0.03] shadow-[0_30px_60px_-35px_rgba(0,0,0,0.9)] transition-[border-color,box-shadow] duration-500 hover:border-[color-mix(in_oklab,var(--accent)_60%,transparent)] hover:shadow-[0_34px_70px_-30px_color-mix(in_oklab,var(--accent)_45%,transparent)] focus-visible:outline-none focus-visible:border-[var(--accent)]"
      >
        {post.coverImage ? (
          <>
            {/* Scaled up slightly so the parallax drift never shows an edge */}
            <motion.div style={{ y: imgY, scale: reduce ? 1 : 1.16 }}>
              <Image
                src={post.coverImage}
                alt=""
                width={800}
                height={1000}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={`block w-full object-cover ${uniform ? "h-[300px]" : "h-auto max-h-[560px] min-h-[260px]"} transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]`}
                onLoad={(e) => {
                  const a = accentFromImage(e.currentTarget);
                  if (a) setAccent(a);
                }}
                {...(blurDataURL ? { placeholder: "blur", blurDataURL } : {})}
              />
            </motion.div>
            {arrow}
            {/* Text sits on the image, over a gradient that only darkens the bottom */}
            <div className="absolute inset-0 flex flex-col justify-end bg-[linear-gradient(to_top,color-mix(in_oklab,var(--accent)_22%,rgb(0_0_0/0.92))_0%,color-mix(in_oklab,var(--accent)_12%,rgb(0_0_0/0.45))_45%,transparent_100%)] p-5 transition-[background] duration-700">
              <div className="mb-3">{meta}</div>
              <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-white text-balance">
                {post.title}
              </h3>
              {post.excerpt && (
                <p className="mt-2 text-sm leading-relaxed text-white/75 line-clamp-2">{post.excerpt}</p>
              )}
            </div>
          </>
        ) : (
          <div className={`relative flex ${uniform ? "h-[300px]" : "min-h-[260px]"} flex-col justify-end bg-gradient-to-br ${textTints[idx % textTints.length]} p-6`}>
            {arrow}
            <div className="mb-3">{meta}</div>
            <h3 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white text-balance">
              {post.title}
            </h3>
            {post.excerpt && (
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/80 line-clamp-4">{post.excerpt}</p>
            )}
          </div>
        )}
        {/* Cursor-following sheen, only visible while hovering */}
        <motion.span
          aria-hidden="true"
          style={{ background: sheen }}
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </MotionLink>
    </MotionDiv>
  );
}
