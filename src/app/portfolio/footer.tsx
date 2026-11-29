"use client";

import { FaGithub, FaLinkedin, FaFileAlt, FaMapMarkerAlt, FaEnvelope, FaPenNib } from "react-icons/fa";
import { SiApplemusic } from "react-icons/si";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

export default function Footer() {
  const copyEmail = () => {
    navigator.clipboard.writeText("namanpandey10@gmail.com");
    toast.success("Email copied to clipboard!");    
  };

  return (
    <footer className="relative w-full mt-10 py-12 text-white border-t border-hairline bg-ink/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-3 gap-8">

        {/* Left - Info */}
        <motion.div
          className="space-y-3 text-sm leading-relaxed text-soft"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <p className="hover:text-brand transition">© {new Date().getFullYear()} Parjanya Pandey</p>
          <p className="hover:text-brand transition"><span className="inline-flex items-center gap-1.5"><FaMapMarkerAlt className="text-brand/80" aria-hidden="true" /> Ghaziabad, India</span></p>
          <p>
            <FaEnvelope className="inline text-brand/80 mr-1.5 -mt-0.5" aria-hidden="true" />
            <button
              type="button"
              onClick={copyEmail}
              className="underline underline-offset-4 decoration-hairline hover:text-brand transition"
            >
              Copy Email
            </button>{" "}
            or{" "}
            <a
              href="mailto:namanpandey10@gmail.com"
              className="underline underline-offset-4 hover:text-brand transition"
            >
              Send Mail
            </a>
          </p>
        </motion.div>

        {/* Center - Links */}
        <motion.div
          className="flex flex-col space-y-3 text-sm leading-relaxed text-white/70"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <a
            href="/blog"
            className="hover:underline underline-offset-4 transition hover:text-brand"
          >
            <span className="inline-flex items-center gap-1.5"><FaPenNib className="text-brand/80" aria-hidden="true" /> Read My Blog</span>
          </a>
          <a
            href="https://music.apple.com/in/playlist/beauty/pl.u-11zBJ7afNL1qBkq"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-4 transition flex items-center gap-1 hover:text-[oklch(0.76_0.15_18)]"
          >
            <SiApplemusic className="text-[oklch(0.76_0.15_18)]" aria-hidden="true" /> Vibe with my playlist
          </a>
        </motion.div>

        {/* Right - Socials */}
        <motion.div
          className="flex gap-4 justify-start md:justify-end items-start text-white/70"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <a
            href="https://github.com/Jrap-bit"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand transition hover:scale-110"
            aria-label="GitHub"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://linkedin.com/in/parjanyapandey"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand transition hover:scale-110"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href="/Resources/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand transition hover:scale-110"
            aria-label="Resume"
          >
            <FaFileAlt size={20} />
          </a>
        </motion.div>
      </div>
    </footer>
  );
}