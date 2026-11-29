'use client';

import type { BlogPostPreview } from "~/lib/getAllPostPreviews";
import BlogPreview from "./BlogPreview";

const Masonry = require("react-masonry-css").default;

const breakpointColumnsObj = {
  default: 3,
  1024: 2,
  640: 1,
};

export default function BlogListGrid({ posts }: { posts: BlogPostPreview[] }) {
  return (
    <div className="mt-16 md:mt-20 max-w-7xl mx-auto">
      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="flex gap-5"
        columnClassName="space-y-5"
      >
        {posts.map((post, idx) => (
          <BlogPreview key={post.slug} post={post} idx={idx} />
        ))}
      </Masonry>
    </div>
  );
}