"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";

type Project = {
  title: string;
  description: string;
  src: string;
  body: string;
  points?: string[];
  tech: string[];
  ctaLink?: string;
  // Case studies only: the measurable before → after
  outcome?: { before: string; after: string };
  tint?: string;
};

const caseStudies: Project[] = [
  {
    title: "INTEGRATE Framework",
    description: "Internal Integration Delivery Pipeline Framework at IBM",
    src: "/images/projects/integrate.png",
    tint: "tint-cyan",
    outcome: { before: "500+ backlog items", after: "a sprint-based delivery pipeline" },
    tech: ["Product strategy", "Agile", "Partner ecosystem"],
    body: "A strategic integration delivery pipeline developed at IBM under the I.N.T.E.G.R.A.T.E. framework to reduce integration backlog, strengthen third-party relationships, and streamline delivery of QRadar DSM integrations.",
    points: [
      "Addressed 500+ integration backlog items causing client escalations and delivery bottlenecks",
      "Established a sprint-based model with clearly defined phases: Plan → Schedule → Onboard → Develop → Test → Release → Evaluate → Grow",
      "Introduced standardized onboarding and delivery workflows using agile and automation practices",
      "Formulated the 9-principle I.N.T.E.G.R.A.T.E. framework: Identify, Nurture, Technology, Efficient, Grow, Responsive, Adaptive, Transparent, Evolving",
      "Enabled proactive collaboration with integration partners and internal cross-functional teams (CSM, PM, BizDev)",
      "Reduced delivery time and improved roadmap alignment with ecosystem partners",
    ],
  },
  {
    title: "ESA Contract Automation",
    description: "PDF Parsing & Part Code Matching Tool for ESA at IBM",
    src: "/images/projects/esa.png",
    tint: "tint-violet",
    outcome: { before: "A month-long manual validation", after: "a 1–2 hour task" },
    tech: ["Django", "PDF parsing", "Excel reports"],
    body: "A Django-based internal tool to automate ESA contract validation by parsing structured tables from PDF contracts and comparing part codes against internal databases.",
    points: [
      "Logic-based parsing of PDF tables for extracting part codes",
      "Classifies parts into Eligible / Ineligible / Replacement based on business logic",
      "Generates structured Excel reports to streamline manual validation",
      "Reduced a month-long manual validation workflow to a 1–2 hour task",
    ],
  },
  {
    title: "Guardium RAG Chatbot",
    description: "Watsonx-powered RAG chatbot for Guardium sales enablement",
    src: "/images/projects/chatbot.png",
    tint: "tint-rose",
    outcome: { before: "Hours of document search", after: "answers in seconds" },
    tech: ["watsonx.ai", "Granite", "Watsonx Discovery", "React"],
    body: "An AI-powered chatbot built for IBM’s Guardium sales teams to answer documentation-based queries using a Retrieval-Augmented Generation (RAG) pipeline. Reduced search time from hours to seconds.",
    points: [
      "Uses IBM Watsonx.ai with the Granite foundation model for answer generation",
      "Connects to Watsonx Discovery to retrieve relevant Guardium documents",
      "Frontend built in React; API orchestrates retrieval + generation flow",
      "Accelerated response time for internal sellers and reduced onboarding friction",
    ],
  },
];

const sideProjects: Project[] = [
  {
    title: "CoffeeChain",
    description: "Blockchain-based supply chain management for coffee logistics.",
    src: "/images/projects/coffeeblocks.png",
    ctaLink: "https://github.com/Jrap-bit/CoffeeChain",
    tech: ["Python", "Django", "Blockchain", "Web3"],
    body: "CoffeeChain is a blockchain-powered supply chain management system that enhances transparency and traceability in coffee logistics. Combines smart contracts, Django for backend, and a modern UI for stakeholders.",
  },
  {
    title: "TuneLink",
    description: "Spotify + YouTube downloader and playlist cloner.",
    src: "/images/projects/tunelink.png",
    ctaLink: "https://github.com/Jrap-bit/TuneLink",
    tech: ["Python", "YouTube API", "Spotify Web API"],
    body: "Effortlessly merges Spotify and YouTube, enabling direct song downloads and playlist duplication on YouTube. A productivity tool for music lovers.",
  },
  {
    title: "CipherGuard",
    description: "Robust encryption suite using React + Django.",
    src: "/images/projects/cipherguard.png",
    ctaLink: "https://github.com/Jrap-bit/CipherGuard",
    tech: ["JavaScript", "React", "Django"],
    body: "Merges classic and modern encryption algorithms in a clean web interface. Great for learning about cipher strength and data protection strategies.",
  },
  {
    title: "MetroDeals",
    description: "MERN stack-powered online deal finder.",
    src: "/images/projects/metrodeals.png",
    ctaLink: "https://github.com/MrDXTR/MetroDeals",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    body: "Authentication, location tags, product insights. Fullstack application built for seamless shopping exploration.",
  },
  {
    title: "Attendance-System",
    description: "Precision attendance tracking system.",
    src: "/images/projects/attendance.png",
    ctaLink: "https://github.com/Jrap-bit/Attendance-System",
    tech: ["Python", "Flask", "SQLite"],
    body: "A facial recognition–based attendance system designed for classroom scenarios. Leverages computer vision to identify students and log attendance automatically.",
  },
  {
    title: "MalwareGuard",
    description: "Advanced malware analysis toolkit using YARA.",
    src: "/images/projects/malwareguard.png",
    ctaLink: "https://github.com/Jrap-bit/MalwareGuard",
    tech: ["Python", "Pandas + Scikit-learn", "PEfile", "YARA"],
    body: "Employs YARA Rules, SSDEEP hashing, and Boosted Random Forests for highly accurate malware detection and classification.",
  },
  {
    title: "siNUsoid v6",
    description: "Official website for siNUsoid v6 tech fest.",
    src: "/images/projects/sinusoid.png",
    ctaLink: "https://github.com/Akshat7274/v6_main_site",
    tech: ["HTML", "CSS", "JavaScript"],
    body: "Designed, deployed and maintained for the NIIT University's annual tech fest. Supports user registration, event info, and sponsor banners.",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-hairline px-2.5 py-0.5 text-xs text-soft">
          {t}
        </li>
      ))}
    </ul>
  );
}

function CaseStudy({ project, flip, onOpen }: { project: Project; flip: boolean; onOpen: () => void }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease }}
      className={`${project.tint} grid items-center gap-6 md:gap-10 md:grid-cols-[1.15fr_1fr]`}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Read the ${project.title} story`}
        className={`group relative block aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-[0_30px_70px_-35px_var(--tint)] transition-shadow duration-700 hover:shadow-[0_36px_80px_-30px_var(--tint)] ${flip ? "md:order-2" : ""}`}
      >
        <Image
          src={project.src}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 55vw"
          className="object-cover object-top transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.035]"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
      </button>

      <div className="flex flex-col gap-5">
        <h3 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-white text-balance">
          {project.title}
        </h3>
        <p className="text-[1.0625rem] leading-[1.75] text-soft max-w-[54ch]">{project.body}</p>
        {project.outcome && (
          <p className="font-display text-lg md:text-xl leading-snug text-white/70">
            {project.outcome.before}
            <ArrowRight aria-hidden="true" className="mx-2 inline size-5 -mt-0.5 text-tint" />
            <span className="text-white">{project.outcome.after}</span>
          </p>
        )}
        <Tags items={project.tech} />
        <button type="button" onClick={onOpen} className="btn-ghost self-start mt-1">
          Read the story <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </motion.article>
  );
}

function SideProjectIndex({ onOpen }: { onOpen: (p: Project) => void }) {
  const [hovered, setHovered] = useState<Project | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      onPointerLeave={() => setHovered(null)}
    >
      <ul className="border-t border-hairline">
        {sideProjects.map((p) => (
          <li key={p.title} className="border-b border-hairline">
            <div
              className="group relative grid items-center gap-x-6 gap-y-2 py-5 md:py-6 grid-cols-[auto_1fr_auto] md:grid-cols-[minmax(0,14rem)_1fr_auto_auto]"
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(p)}
            >
              {/* Phones get a thumbnail; desktop gets the floating preview */}
              <div className="relative row-span-2 md:hidden size-16 overflow-hidden rounded-lg ring-1 ring-white/10">
                <Image src={p.src} alt="" fill sizes="64px" className="object-cover object-top" />
              </div>

              <button
                type="button"
                onClick={() => onOpen(p)}
                className="text-left font-display text-xl md:text-2xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-brand after:absolute after:inset-0 after:content-['']"
              >
                {p.title}
              </button>
              <p className="col-start-2 md:col-start-auto text-[0.9375rem] leading-[1.6] text-soft">{p.description}</p>
              <div className="hidden md:block">
                <Tags items={p.tech.slice(0, 3)} />
              </div>

              {p.ctaLink && (
                <a
                  href={p.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.title} on GitHub`}
                  className="relative z-10 row-span-2 md:row-span-1 col-start-3 md:col-start-auto flex size-10 items-center justify-center rounded-full border border-hairline text-soft transition-colors duration-300 hover:border-violet/50 hover:text-violet"
                >
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>

      {/* Floating screenshot that trails the cursor while a row is hovered */}
      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block"
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              key={hovered.title}
              initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: -2 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease }}
              className="absolute left-6 -top-24 w-72 aspect-[16/10] overflow-hidden rounded-xl ring-1 ring-white/15 shadow-[0_30px_60px_-20px_oklch(0.04_0.02_255)]"
            >
              <Image src={hovered.src} alt="" fill sizes="288px" className="object-cover object-top" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-ink/75 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.45, ease }}
            className={`${project.tint ?? "tint-cyan"} relative flex max-h-[92svh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border border-hairline bg-panel shadow-[0_40px_90px_-30px_oklch(0.04_0.02_255)]`}
          >
            <div className="relative aspect-[16/8] shrink-0">
              <Image src={project.src} alt={`${project.title} screenshot`} fill sizes="672px" className="object-cover object-top" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-panel via-panel/10 to-transparent" />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-hairline bg-ink/70 text-white transition-colors hover:text-brand"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="flex flex-col gap-5 overflow-y-auto px-6 pb-7 pt-1 sm:px-9 sm:pb-9">
              <div>
                <h3 id="project-dialog-title" className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-soft">{project.description}</p>
              </div>
              <p className="text-[1.0625rem] leading-[1.75] text-white/85">{project.body}</p>
              {project.points && (
                <ul className="list-disc space-y-2.5 pl-5 text-base leading-[1.7] text-white/80 marker:text-tint">
                  {project.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              )}
              <Tags items={project.tech} />
              {project.ctaLink && (
                <a href={project.ctaLink} target="_blank" rel="noopener noreferrer" className="btn-primary self-start mt-2">
                  <FaGithub aria-hidden="true" /> View Code
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function ProjectsSection() {
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <div>
      <h2 className="section-title mb-12 md:mb-16">Projects</h2>

      <h3 className="mb-8 md:mb-10 font-display text-2xl md:text-3xl font-semibold tracking-tight text-white">
        At IBM
      </h3>
      <div className="flex flex-col gap-16 md:gap-24">
        {caseStudies.map((p, i) => (
          <CaseStudy key={p.title} project={p} flip={i % 2 === 1} onOpen={() => setOpen(p)} />
        ))}
      </div>

      <h3 className="mt-24 md:mt-32 mb-6 font-display text-2xl md:text-3xl font-semibold tracking-tight text-white">
        Side projects
      </h3>
      <SideProjectIndex onOpen={setOpen} />

      <ProjectDialog project={open} onClose={close} />
    </div>
  );
}
