"use client";

import React from "react";
import StatusCard from "./cards/StatusCard";
import { PiStreamCard } from "./cards/PiStream";
import { WhatImThinkingCard } from "./cards/ThoughtBox";
import { CurrentlyReadingCard } from "./cards/ReadingCard";
import SpotifyCard from "./cards/SpotifyCard";
import { LatestBlogCard } from "./cards/BlogCard";
import { QuoteCard } from "./cards/QuoteCard";
import { NorthStarCard } from "./cards/MetricCard";
import { MovieShelfCard } from "./cards/MovieCard";
import { OneLiner } from "./cards/OneLiner";

export default function AboutMe() {
  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col items-start gap-6 lg:gap-4 text-white">
      <div className="w-full flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <h2 className="section-title lg:text-5xl lg:whitespace-nowrap">Beneath the Surface</h2>
        <OneLiner />
      </div>

      {/* Bento Grid Layout */}
      <div className="mt-4 lg:mt-0 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-4 w-full auto-rows-auto lg:flex-1 lg:min-h-0 lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)_auto] lg:[&_.panel]:p-4">
        {/* Row 1 */}
        <div className="md:col-span-1 flex flex-col gap-4 lg:min-h-0 lg:[&>*:last-child]:flex-1">
          <StatusCard />
          <WhatImThinkingCard />
        </div>
        <div className="md:col-span-2 lg:min-h-0">
          <PiStreamCard />
        </div>

        {/* Row 2 */}
        <div className="md:col-span-1 lg:min-h-0">
          <CurrentlyReadingCard />
        </div>
        <div className="md:col-span-1 flex flex-col gap-4 lg:min-h-0 lg:[&>*:last-child]:flex-1">
          <NorthStarCard />
          <LatestBlogCard />
        </div>
        <div className="md:col-span-1 lg:min-h-0">
          <SpotifyCard />
        </div>

        {/* Row 3 */}
        <div className="md:col-span-2 lg:min-h-0">
          <MovieShelfCard />
        </div>
        <div className="md:col-span-1 lg:min-h-0">
          <QuoteCard />
        </div>
      </div>
    </div>
  );
}
