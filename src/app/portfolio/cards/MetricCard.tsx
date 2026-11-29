"use client";

import { useState, useEffect } from "react";
import { Compass } from "lucide-react";
import { motion } from "framer-motion";

export const NorthStarCard = () => {
  const [score, setScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setScore(87), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="panel panel-tint tint-blue p-5 text-white overflow-hidden group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >

      {/* Content */}
      <h3 className="card-title mb-3 lg:mb-2"><Compass className="size-4 text-tint" aria-hidden="true" />North Star Metric</h3>

      <p className="text-base text-neutral-50 mb-4 lg:mb-2.5 z-10 relative">Follow What Echoes</p>

      <div className="text-xs text-neutral-200 flex justify-between items-center mb-2 z-10 relative">
        <span>Fulfillment Score</span>
        <span>{score}%</span>
      </div>

      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden z-10 relative">
        <motion.div
          className="h-full bar-tint rounded-full"
          animate={{ width: `${score}%` }}
          transition={{ duration: 1 }}
        />
      </div>
    </motion.div>
  );
};