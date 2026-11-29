"use client";

import { useEffect, useState } from "react";
import { PenLine } from "lucide-react";
import { motion } from "framer-motion";

export const LatestBlogCard = () => {
  const [latestPost, setLatestPost] = useState<{
    title: string;
    link: string;
    pubDate: string;
  } | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      const res = await fetch("/api/latest-blog");
      const data = await res.json();
      setLatestPost(data);
    };

    fetchPost();
  }, []);

  return (
    <a
            href={latestPost?.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-xs relative z-10 lg:flex-1 lg:min-h-0"
          >
    <motion.div
      className="panel panel-tint tint-amber p-5 text-white overflow-hidden group h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.01 }}
    >

      <h3 className="card-title mb-3 lg:mb-2"><PenLine className="size-4 text-tint" aria-hidden="true" />Latest Blog</h3>

      {latestPost ? (
        <>
        
          <h4 className="text-sm font-medium relative z-10 text-tint hover:text-white transition-colors">{latestPost.title}</h4>
          <p className="text-xs text-soft relative z-10">
            {new Date(latestPost.pubDate).toLocaleDateString()}
          </p>
            Read Now →
          
        </>
      ) : (
        <p className="text-xs text-soft relative z-10">Loading latest post...</p>
      )}
    </motion.div>
    </a>
  );
};