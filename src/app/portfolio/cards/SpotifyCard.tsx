"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaSpotify } from "react-icons/fa";

type NowPlaying = {
  isPlaying: boolean;
  title: string;
  artist: string;
  album: string;
  albumImageUrl: string | null;
  songUrl: string;
  fallback?: boolean;
};

export default function SpotifyCard() {
  const [data, setData] = useState<NowPlaying | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrack = async () => {
      try {
        const res = await fetch("/api/spotify/now-playing");
        const nowPlaying = (await res.json()) as Partial<NowPlaying> & {
          error?: string;
        };

        if (res.ok && nowPlaying.title) {
          setData(nowPlaying as NowPlaying);
        } else {
          const fallbackRes = await fetch("/api/spotify/recently-played");
          const lastPlayed =
            (await fallbackRes.json()) as Partial<NowPlaying> & {
              error?: string;
            };

          if (!fallbackRes.ok || !lastPlayed.title) {
            throw new Error(
              lastPlayed.error ?? "No Spotify track is available",
            );
          }

          setData(lastPlayed as NowPlaying);
        }
      } catch (err) {
        console.error("Spotify API failed:", err);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchTrack();
    const interval = setInterval(fetchTrack, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="panel panel-tint tint-green p-5 text-white overflow-hidden group h-full flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.01 }}
    >
      {/* Heading */}
      <h3 className="card-title mb-3 lg:mb-2">
        <FaSpotify className="size-4 text-tint" aria-hidden="true" />
        Currently Listening
      </h3>

      {loading ? (
        <p className="relative z-10 text-xs text-soft">
          Loading track...
        </p>
      ) : !data ? (
        <p className="relative z-10 text-xs text-soft">
          No track available
        </p>
      ) : (
        <a
          href={data.songUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 flex flex-1 min-h-0 w-full flex-col items-center justify-between gap-3 lg:gap-2 text-center"
        >
          {/* Track Info */}
          <div>
            <h4 className="text-base font-medium text-white">{data.title}</h4>
            <p className="text-sm text-white/80">{data.artist}</p>
            <p className="mt-1 text-xs text-soft/80">{data.album}</p>
          </div>

          {/* Album art grows to fill the card's free height on desktop (square, capped) */}
          <div className="flex w-full items-center justify-center lg:flex-1 lg:min-h-0">
            <div className="relative aspect-square h-40 lg:h-full lg:max-h-64">
              {data.isPlaying && (
                <motion.div
                  className="absolute -inset-1.5 rounded-2xl border-2 border-green-400 opacity-50"
                  animate={{ scale: [1, 1.06, 1], opacity: [0.5, 0.2, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}

              {data.albumImageUrl ? (
                <img
                  src={data.albumImageUrl}
                  alt={`${data.album} album cover`}
                  className="relative z-10 size-full rounded-xl object-cover shadow-[0_18px_40px_-18px_oklch(0_0_0/0.9)]"
                />
              ) : (
                <div className="relative z-10 flex size-full items-center justify-center rounded-xl bg-white/5 text-green-400">
                  <FaSpotify size={48} />
                </div>
              )}

              {/* Spotify Logo Overlay */}
              <div className="absolute top-1.5 left-1.5 z-20 rounded-full bg-black/70 p-[2px]">
                <FaSpotify size={16} className="text-green-500" />
              </div>
            </div>
          </div>

          {/* Status Label */}
          <p className="text-[11px] tracking-wide text-soft uppercase">
            {data.isPlaying ? "Now Playing" : "Last Played"}
          </p>
        </a>
      )}
    </motion.div>
  );
}
