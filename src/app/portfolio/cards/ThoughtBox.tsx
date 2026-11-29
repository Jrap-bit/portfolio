import { motion } from "framer-motion";
import { Brain } from "lucide-react";

export const WhatImThinkingCard = () => {
  return (
    <motion.div
      className="panel panel-tint tint-indigo p-5 text-white overflow-hidden group h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.01 }}
    >

      {/* Content */}
      <h3 className="card-title mb-3 lg:mb-2"><Brain className="size-4 text-tint" aria-hidden="true" />What I’m Thinking</h3>
      <p className="text-[0.9375rem] leading-[1.65] text-white/80 z-10 relative">
      Building a product is prioritization, narrative, and timing.
      </p>
    </motion.div>
  );
};