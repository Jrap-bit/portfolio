"use client";

import { Clapperboard } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export const MovieShelfCard = () => {
  return (
    <motion.div
      className="panel panel-tint tint-orange p-5 text-white overflow-hidden group h-full flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >

      <h3 className="card-title mb-2 relative z-10"><Clapperboard className="size-4 text-tint" aria-hidden="true" />Movie That Shaped Me</h3>

      {/* One flat row: three equal-height boxes, same padding, same gap, so first lines and bottoms line up */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] gap-3">
        <div className="rounded-xl border border-hairline bg-white/[0.04] p-3 flex gap-3 sm:col-span-2 lg:col-span-1">
          <Image
            src="/images/movie.jpg"
            alt="Dead Poets Society poster"
            width={76}
            height={114}
            className="h-[114px] w-[76px] lg:h-[96px] lg:w-[64px] shrink-0 rounded-md object-cover"
          />
          <div className="min-w-0">
            <p className="text-sm font-medium leading-snug text-white">Dead Poets Society (1989)</p>
            <p className="text-xs text-soft mb-1">Directed by Peter Weir</p>
            <p className="text-xs text-white/75 leading-[1.6]">
              Taught me the weight of words, and the risk of not using them. Words and ideas can change the world.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-hairline bg-white/[0.04] p-3">
          <p className="text-tint text-xs mb-1 font-semibold">Inspired Me</p>
          <p className="text-sm text-white mb-1 leading-snug">The Secret Life of Walter Mitty</p>
          <p className="text-xs text-white/75 leading-[1.6]">
            A reminder to embrace the unknown, finding the extraordinary in the ordinary and seek adventure.
          </p>
        </div>

        <div className="rounded-xl border border-hairline bg-white/[0.04] p-3">
          <p className="text-tint text-xs mb-1 font-semibold">Comfort Movie</p>
          <p className="text-sm text-white mb-1 leading-snug">Rockstar</p>
          <p className="text-xs text-white/75 leading-[1.6]">
            A raw, chaotic reminder that love, art, and pain often speak the same language.
          </p>
        </div>
      </div>
    </motion.div>
  );
};