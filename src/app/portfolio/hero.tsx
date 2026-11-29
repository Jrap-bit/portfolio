"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { Highlight } from "~/components/ui/hero-highlight";
import FancyText from "~/app/portfolio/Fancytext";
import { FaArrowLeft, FaGithub, FaLinkedin } from "react-icons/fa";

const ease = [0.16, 1, 0.3, 1] as const;
// Everything starts visible and only slides into place, so the hero never depends on the animation running
const rise = { hidden: { y: 18 }, visible: { y: 0, transition: { duration: 0.9, ease } } };

export default function Hero() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia("(hover: none)").matches);
  }, []);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
      className="relative isolate w-full min-h-svh flex flex-col md:flex-row items-center justify-center gap-10 md:gap-12 lg:gap-16 xl:gap-24 px-6 md:pl-10 md:pr-24 lg:pr-28 pt-24 pb-28 md:py-16"
    >
      {/* Colour aura: cyan behind the photo, violet and rose behind the name. Diffuse light, not a halo on any element */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[8%] top-[18%] size-[34rem] rounded-full bg-[radial-gradient(circle,oklch(0.62_0.13_215/0.28),transparent_65%)] blur-2xl" />
        <div className="absolute right-[6%] top-[6%] size-[38rem] rounded-full bg-[radial-gradient(circle,oklch(0.58_0.17_300/0.26),transparent_65%)] blur-2xl" />
        <div className="absolute right-[22%] bottom-[2%] size-[26rem] rounded-full bg-[radial-gradient(circle,oklch(0.62_0.15_355/0.18),transparent_65%)] blur-2xl" />
      </div>

      {/* Back to Portal */}
      <a href="/" className="btn-ghost absolute top-6 left-6 z-50 hidden md:inline-flex h-10 text-sm backdrop-blur-md">
        <FaArrowLeft className="size-3.5" aria-hidden="true" /> Back to Portal
      </a>
      <a
        href="/"
        aria-label="Back to Portal"
        className="md:hidden absolute top-4 left-4 z-50 flex size-10 items-center justify-center rounded-full border border-hairline bg-ink/60 backdrop-blur-md text-white"
      >
        <FaArrowLeft className="size-3.5" aria-hidden="true" />
      </a>

      {/* Photo: framed card like the project screenshots; hover (or tap) reveals the anime version and the badge */}
      <motion.button
        type="button"
        variants={rise}
        onMouseEnter={() => !isTouch && setIsFlipped(true)}
        onMouseLeave={() => !isTouch && setIsFlipped(false)}
        onClick={() => isTouch && setIsFlipped((v) => !v)}
        aria-pressed={isFlipped}
        aria-label={isFlipped ? "Show my photo" : "Show my anime version"}
        className="group relative shrink-0 rounded-[2rem] border border-hairline bg-panel/90 p-2 cursor-default shadow-[inset_0_1px_0_0_oklch(0.85_0.115_205/0.22),0_60px_100px_-50px_oklch(0.02_0.02_255/0.95),0_20px_40px_-24px_oklch(0.02_0.02_255/0.8)] transition-[border-color,transform] duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-violet/40"
      >
        <span className="relative block w-[260px] h-[360px] md:w-[360px] md:h-[500px] lg:w-[400px] lg:h-[560px] overflow-hidden rounded-[1.5rem]">
          <Image
            src="/images/real.jpg"
            alt="Parjanya"
            fill
            priority
            sizes="(max-width: 768px) 260px, 400px"
            className={`object-cover transition-opacity duration-300 ${isFlipped ? "opacity-0" : "opacity-100"}`}
          />
          <Image
            src="/images/anime.png"
            alt="Anime version of Parjanya"
            fill
            sizes="(max-width: 768px) 260px, 400px"
            className={`object-cover transition-opacity duration-500 ${isFlipped ? "opacity-100" : "opacity-0"}`}
          />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" />

          {/* Badge lives on the photo, so revealing it never shifts the layout */}
          <span className="absolute inset-x-3 bottom-3 flex justify-center">
            <AnimatePresence mode="wait" initial={false}>
              {isFlipped ? (
                <motion.span
                  key="badge"
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.4, ease }}
                  className="relative overflow-hidden rounded-full border border-violet/40 bg-ink/70 px-4 py-2 text-center font-display text-sm font-semibold text-violet backdrop-blur-md"
                >
                  <span className="relative z-10">Domain Expansion: Limitless Productivity</span>
                  <motion.span
                    aria-hidden="true"
                    initial={{ x: "-120%" }}
                    animate={{ x: ["-120%", "120%"] }}
                    transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                </motion.span>
              ) : (
                <motion.span
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-full border border-white/15 bg-ink/50 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-md"
                >
                  {isTouch ? "Tap me" : "Hover me"}
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </span>
      </motion.button>

      {/* Text */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-2xl gap-6">
        <motion.h1 variants={rise} className="font-display leading-none">
          <span className="block font-sans text-lg md:text-2xl font-medium text-white mb-3">Hey! I&apos;m</span>
          <FancyText
            text="Parjanya Pandey"
            className="text-[3.25rem] md:text-6xl lg:text-7xl xl:text-[5.25rem] font-bold tracking-[-0.045em] text-white"
          />
        </motion.h1>

        <motion.p variants={rise} className="text-lg md:text-xl font-medium text-white">
          <Highlight className="leading-loose">Building secure digital experiences</Highlight>
          <br />
          <Highlight className="leading-8">at the intersection of product and code</Highlight>
        </motion.p>

        <motion.p variants={rise} className="text-base md:text-[1.0625rem] leading-[1.75] text-soft max-w-[54ch]">
          I’m a developer turned product thinker, working across cybersecurity, software, and web development. I enjoy
          crafting intuitive systems — where user needs, clean code, and sharp design all come together.
        </motion.p>

        {/* Where I am now, as a quiet two-line list rather than a status badge */}
        <motion.dl
          variants={rise}
          className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-t border-hairline pt-5 text-left text-[0.9375rem]"
        >
          <dt className="text-violet">Currently</dt>
          <dd className="text-white">
            M.E. Software Systems <span className="text-soft">at</span> BITS Pilani
          </dd>
          <dt className="text-violet">Previously</dt>
          <dd className="text-white">
            Associate Product Manager <span className="text-soft">at</span> IBM
          </dd>
        </motion.dl>

        <motion.div variants={rise} className="flex flex-wrap items-center justify-center md:justify-start gap-3">
          <a href="#contact" className="btn-primary">
            Contact Me
          </a>
          <a href="/Resources/cv.pdf" target="_blank" rel="noreferrer" className="btn-ghost">
            Download Resume
          </a>
          <span className="flex gap-1 pl-1 text-lg text-soft">
            <a
              href="https://github.com/Jrap-bit"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex size-11 items-center justify-center rounded-full transition-colors hover:text-brand"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/in/parjanyapandey"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex size-11 items-center justify-center rounded-full transition-colors hover:text-brand"
            >
              <FaLinkedin />
            </a>
          </span>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <a
        href="#timeline"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-xs font-medium text-soft transition-colors hover:text-white [@media(max-height:700px)]:hidden"
      >
        Scroll
        <ChevronDown className="size-4 animate-bounce motion-reduce:animate-none" aria-hidden="true" />
      </a>
    </motion.div>
  );
}
