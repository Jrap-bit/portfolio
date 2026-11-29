"use client";

import { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export const CurrentlyReadingCard = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleInteraction = () => {
    if (isMobile) {
      setIsFlipped(!isFlipped);
    }
  };

  const handleHoverStart = () => {
    if (!isMobile) {
      setIsFlipped(true);
    }
  };

  const handleHoverEnd = () => {
    if (!isMobile) {
      setIsFlipped(false);
    }
  };

  return (
    <motion.div
      className="panel panel-tint tint-violet p-5 text-white overflow-hidden group h-full flex flex-col"
      onClick={handleInteraction}
      onHoverStart={handleHoverStart}
      onHoverEnd={handleHoverEnd}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.01 }}
    >

      <h3 className="card-title mb-3"><BookOpen className="size-4 text-tint" aria-hidden="true" />Currently Reading</h3>

      <div className="relative w-full h-56 lg:h-auto lg:flex-1 lg:min-h-0 preserve-3d z-10">
        <AnimatePresence initial={false}>
          {!isFlipped ? (
            <motion.div
              key="front"
              initial={{ rotateY: 180, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -180, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src="https://res.cloudinary.com/dymq9dve3/image/upload/v1786136494/How-to-rig-an-election_ahp5nc.jpg"
                alt="Book Cover"
                width={500}
                height={300}
                className="w-full h-40 lg:h-[calc(100%-5rem)] rounded-lg object-cover mb-3"
              />
              <h4 className="text-sm font-medium">How to Rig an Election</h4>
              <p className="text-xs text-soft">
              by Brian Klaas and Nic Cheeseman
              </p>
              <p className="text-xs text-soft/80 mt-2 italic">
                {isMobile ? "Tap to flip" : "Hover to flip"}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="back"
              initial={{ rotateY: 180, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -180, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0 p-3 bg-black/70 rounded-xl"
            >
              <h4 className="text-sm font-semibold mb-2 text-tint">
                Why I Picked This
              </h4>
              <p className="text-sm text-white/80 leading-[1.65]">
              Modern day elections are always under scrutiny by the public and media. I chose this book to delve deeper into the machinery of elections and how despots and autocrats tend to behave in order to manipulate the system to their advantage. The book provides a comprehensive analysis of the tactics used to rig elections and the implications for democracy worldwide.
              </p>
              <p className="text-xs text-soft/80 mt-2 italic">
                {isMobile ? "Tap to flip back" : ""}
              </p>
            </motion.div>
          )}  
        </AnimatePresence>
      </div>
    </motion.div>
  );
};