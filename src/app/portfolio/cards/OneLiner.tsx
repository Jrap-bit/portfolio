import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export const OneLiner = () => (
    <motion.p
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-[60ch] lg:max-w-[78ch] text-lg lg:text-base leading-[1.65] text-soft text-pretty lg:pb-1"
    >
      Half developer, half storyteller — but this site? Fully me. Welcome to the overlap between engineering precision and creative intuition.
    </motion.p>
  );