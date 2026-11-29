"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaUser,
  FaCode,
  FaBriefcase,
  FaGraduationCap,
  FaGithub,
  FaLinkedin,
  FaFileAlt,
  FaCertificate,
  FaProjectDiagram,
  FaEnvelope
} from "react-icons/fa";

const sections = [
  { id: "Hero", icon: <FaUser />, label: "Home" },
  { id: "timeline", icon: <FaGraduationCap />, label: "Experience" },
  { id: "tech", icon: <FaCode />, label: "Skills" },
  { id: "certifications", icon: <FaCertificate />, label: "Certifications" },
  { id: "projects", icon: <FaProjectDiagram />, label: "Projects" },
  { id: "about", icon: <FaBriefcase />, label: "About" },
  { id: "contact", icon: <FaEnvelope />, label: "Contact" },
];

export default function Dock() {
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkStyle =
    "group relative flex items-center justify-center size-10 rounded-full transition-colors duration-300";

  const tooltipStyle =
    "absolute right-full mr-3 text-xs font-medium whitespace-nowrap bg-panel border border-hairline text-white px-2.5 py-1 rounded-full opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 transition-all duration-300 pointer-events-none shadow-[var(--shadow-lift)]";

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center gap-1 bg-ink/60 backdrop-blur-xl p-2 rounded-full border border-hairline shadow-[var(--shadow-lift)]">
      {sections.map((section) => (
        <motion.a
          key={section.id}
          href={`#${section.id}`}
          aria-label={section.label}
          className={`${linkStyle} ${
            activeSection === section.id ? "bg-brand text-ink" : "text-soft hover:text-white hover:bg-white/[0.06]"
          }`}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className={tooltipStyle}>{section.label}</span>
          <span className="text-base">{section.icon}</span>
        </motion.a>
      ))}

      <div className="w-5 border-t border-hairline my-1.5" />

      {[{
        href: "https://github.com/Jrap-bit",
        icon: <FaGithub />,
        label: "GitHub",
      }, {
        href: "https://linkedin.com/in/parjanyapandey",
        icon: <FaLinkedin />,
        label: "LinkedIn",
      }, {
        href: "/Resources/cv.pdf",
        icon: <FaFileAlt />,
        label: "Resume",
      }].map((link) => (
        <motion.a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className={`${linkStyle} text-soft hover:text-white hover:bg-white/[0.06]`}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className={tooltipStyle}>{link.label}</span>
          <span className="text-base">{link.icon}</span>
        </motion.a>
      ))}
    </div>
  );
}
