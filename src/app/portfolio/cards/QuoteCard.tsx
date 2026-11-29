"use client";

import { useState, useEffect } from "react";
import { Quote } from "lucide-react";
import { motion } from "framer-motion";
import { FaEllipsisH } from "react-icons/fa";

export const QuoteCard = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <motion.div
      className="panel panel-tint tint-rose p-5 text-white overflow-hidden group h-full flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.01 }}
    >

      {/* Heading */}
      <h3 className="card-title mb-3"><Quote className="size-4 text-tint" aria-hidden="true" />Life Quote</h3>

      {/* Quote or Loader */}
      <div className="h-24 flex items-center justify-center relative z-10 text-center">
        {isLoading ? (
          <motion.div
            animate={{ opacity: [0.2, 0.7, 0.2] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-soft/80"
          >
            <FaEllipsisH size={24} />
          </motion.div>
        ) : (
          <motion.blockquote
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[0.9375rem] text-white/85 italic leading-[1.65]"
          >
            "But only in their dreams can men be truly free. ‘Twas always thus, and always thus will be."
            <footer className="text-xs text-soft mt-2.5 not-italic">— John Keating</footer>
          </motion.blockquote>
        )}
      </div>
    </motion.div>
  );
};