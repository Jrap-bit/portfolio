"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import Image from "next/image";
import { Highlight } from "~/components/ui/hero-highlight";
import FancyText from "~/app/portfolio/Fancytext";
import { FaArrowLeft, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleImageToggle = () => {
    if (isMobile) {
      setIsHovered((prev) => !prev);
    }
  };

  const heroRef = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(heroRef, { amount: 0.4 });

  useEffect(() => {
    if (isInView) controls.start("visible");
  }, [isInView, controls]);

  return (
    <motion.section
      ref={heroRef}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.15 },
        },
      }}
      className="w-full min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 px-6 md:px-12 py-10 relative"
    >
      <div className="h-6 md:h-10" />

      {/* Back to Portal Buttons */}
      <a
        href="/"
        className="btn-ghost absolute top-6 left-6 z-50 hidden md:inline-flex h-10 text-sm backdrop-blur-md"
      >
        <FaArrowLeft className="size-3.5" aria-hidden="true" /> Back to Portal
      </a>
      <a
        href="/"
        aria-label="Back to Portal"
        className="md:hidden absolute top-4 left-4 z-50 p-2.5 rounded-full border border-hairline bg-ink/60 backdrop-blur-md text-white"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
      </a>

      {/* Image Block */}
      <motion.div
        onMouseEnter={() => !isMobile && setIsHovered(true)}
        onMouseLeave={() => !isMobile && setIsHovered(false)}
        onClick={handleImageToggle}
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0 },
        }}
        className={`group -mt-20 md:mt-0 mx-10 md:mr-23 relative w-[280px] h-[400px] md:w-[420px] md:h-[600px] rounded-4xl overflow-hidden ${isHovered ? "shadow-[-24px_50px_100px_-30px_oklch(0.75_0.14_215/0.7),28px_40px_100px_-30px_oklch(0.7_0.16_305/0.6)]" : "shadow-[-20px_40px_90px_-35px_oklch(0.75_0.14_215/0.5),24px_34px_90px_-36px_oklch(0.7_0.16_305/0.45)]"} ring-1 ring-white/15 transition-shadow duration-700 ease-[var(--ease-out-expo)] cursor-default`}
      >
        <Image
          src="/images/real.jpg"
          alt="Parjanya"
          fill
          priority
          sizes="(max-width: 768px) 280px, 420px"
          className={`object-cover transition-opacity duration-200 ${isHovered ? "opacity-0" : "opacity-100"}`}
        />
        <Image
          src="/images/anime.png"
          alt="Anime version of Parjanya"
          fill
          sizes="(max-width: 768px) 280px, 420px"
          className={`object-cover transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-0"}`}
        />
      </motion.div>

      {/* Text Section */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-xl space-y-7">
        <motion.h1
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="text-center md:text-left font-display leading-none"
        >
          <span className="block font-sans text-lg md:text-2xl font-medium text-soft mb-3">Hey! I'm</span>
          <FancyText text="Parjanya Pandey" className="text-[3.25rem] md:text-7xl font-bold tracking-[-0.04em] text-white" />
        </motion.h1>

        <motion.p
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="text-lg md:text-xl font-medium text-white"
        >
          <Highlight className="leading-loose">
            Building secure digital experiences
          </Highlight>
          <br/>
          <Highlight className="leading-8">
            at the intersection of product and code
          </Highlight>
        </motion.p>

        <motion.p
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="text-base md:text-[1.0625rem] leading-[1.75] text-soft max-w-[56ch]"
        >
          I’m a developer turned product thinker, working across cybersecurity, software, and web development. I enjoy crafting intuitive systems — where user needs, clean code, and sharp design all come together.
        </motion.p>

        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="relative inline-block mt-2 py-2.5 px-5 rounded-full overflow-hidden border border-violet/35 bg-violet/10 text-violet font-display font-semibold text-sm md:text-base select-none"
          >
            <span className="relative z-10 tracking-wide">
              ✦ Domain Expansion: Limitless Productivity ✦
            </span>
            <motion.div
              initial={{ x: "-120%" }}
              animate={{ x: ["-120%", "120%"] }}
              transition={{ repeat: Infinity, duration: 1.3, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent blur-xl"
            />
          </motion.div>
        )}

        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="flex flex-wrap justify-center md:justify-start gap-3 pt-1"
        >
          <a href="#contact" className="btn-primary">
            Contact Me
          </a>
          <a href="/Resources/cv.pdf" target="_blank" rel="noreferrer" className="btn-ghost">
            Download Resume
          </a>
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="flex gap-5 text-xl text-soft"
        >
          <a href="https://github.com/Jrap-bit" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-brand transition-colors">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/parjanyapandey" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-brand transition-colors">
            <FaLinkedin />
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
}
