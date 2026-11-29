"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

type Entry = {
  kind: "work" | "education";
  org: string;
  role: string;
  start: string;
  end?: string;
  place?: string;
  highlight?: string;
  points: string[];
};

const entries: Entry[] = [
  {
    kind: "education",
    org: "BITS Pilani",
    role: "M.E. Software Systems",
    start: "Aug 2026",
    end: "Jul 2028",
    points: [
      "Pursuing a Master of Engineering in Software Systems with a focus on advanced software development, system architecture, and emerging technologies.",
      "Engaging in research projects and coursework that enhance expertise in software engineering principles and practices.",
    ],
  },
  {
    kind: "work",
    org: "IBM",
    role: "Associate Product Manager",
    start: "Sep 2024",
    end: "Mar 2025",
    points: [
      "Led product roadmap and execution for QRadar SIEM integrations with third-party security tools.",
      "Managed stakeholder requests and prioritized features based on business impact and feasibility.",
      "Worked closely with engineering teams to define requirements, track sprints, and resolve roadblocks.",
      "Facilitated alignment across sales, support, and marketing to drive product adoption and clarity.",
      "Delivered new integrations that contributed to revenue growth and platform expansion.",
    ],
  },
  {
    kind: "work",
    org: "IBM",
    role: "Associate Product Manager Intern",
    start: "Jan 2024",
    end: "Aug 2024",
    points: [
      "Spearheaded QRadar SIEM integration projects and ensured timely feature delivery.",
      "Conducted market and competitor research to improve integration strategy.",
      "Facilitated communication between developers and customers to bridge product gaps.",
      "Led documentation for integration workflows, APIs, and enhancement tracking.",
      "Collaborated with users to identify pain points and align roadmap with actual needs.",
    ],
  },
  {
    kind: "education",
    org: "NIIT University",
    role: "B.Tech CSE",
    start: "2020",
    end: "2024",
    place: "Neemrana, India",
    highlight: "CGPA 9.63",
    points: [
      "Studied computer science with a focus on Cybersecurity, Software Engineering, and Full-Stack Development.",
      "Led the Sinusoid Digital Design Team, Member of Consilio: The Design Club, and Binary Beasts: Programming Club.",
    ],
  },
  {
    kind: "education",
    org: "St. Teresa School",
    role: "10th & 12th Boards",
    start: "2017",
    end: "2020",
    place: "Ghaziabad, India",
    points: [
      "12th Boards: 94.5%",
      "10th Boards: 95.6%",
      "Involved in technical team, public speaking initiatives, and design projects.",
    ],
  },
];

function Chapter({ entry }: { entry: Entry }) {
  const ref = useRef<HTMLLIElement>(null);
  // The node lights up once the chapter reaches the middle of the screen
  const active = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const passed = useInView(ref, { margin: "0px 0px -50% 0px", once: true });
  const lit = active || passed;
  const Icon = entry.kind === "work" ? Briefcase : GraduationCap;
  const tint = entry.kind === "work" ? "tint-cyan" : "tint-violet";

  return (
    <li ref={ref} className={`${tint} relative grid grid-cols-[2.5rem_1fr] md:grid-cols-[13rem_4rem_1fr] pb-16 md:pb-24 last:pb-0`}>
      {/* Dates: pinned while the chapter scrolls past (desktop) */}
      <div className="hidden md:block">
        <div className="sticky top-28 pt-1 text-right font-display font-semibold tracking-tight leading-none">
          <p className={`text-3xl transition-colors duration-700 ${lit ? "text-white" : "text-white/35"}`}>{entry.start}</p>
          {entry.end && <p className="mt-2 text-lg text-soft">to {entry.end}</p>}
        </div>
      </div>

      {/* Node on the rail */}
      <div className="relative flex items-start justify-center">
        <span
          className={`sticky top-28 z-10 flex size-9 items-center justify-center rounded-full border transition-all duration-700 ease-[var(--ease-out-expo)] ${
            lit
              ? "border-transparent bg-[var(--tint)] text-ink shadow-[0_0_0_6px_var(--color-ink),0_10px_30px_-8px_var(--tint)]"
              : "border-hairline bg-ink text-soft shadow-[0_0_0_6px_var(--color-ink)]"
          }`}
        >
          <Icon className="size-4" aria-hidden="true" />
          <span className="sr-only">{entry.kind === "work" ? "Work" : "Education"}</span>
        </span>
      </div>

      <div className="min-w-0 pl-3 md:pl-6">
        <p className="md:hidden mb-2 font-display text-sm font-semibold text-tint tabular-nums">
          {entry.start}
          {entry.end && ` – ${entry.end}`}
        </p>
        <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-white text-balance">
          {entry.role}
        </h3>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-soft">
          <span className="text-tint font-medium">{entry.org}</span>
          {entry.place && <span>{entry.place}</span>}
          {entry.highlight && (
            <span className="rounded-full border border-[color-mix(in_oklch,var(--tint)_35%,transparent)] px-2.5 py-0.5 text-sm text-white">
              {entry.highlight}
            </span>
          )}
        </p>
        <ul className="mt-5 max-w-[68ch] list-disc space-y-2.5 pl-5 text-base leading-[1.75] text-soft marker:text-[var(--tint)]">
          {entry.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function TimelineSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <div>
      <h2 className="section-title mb-14 md:mb-20">
        Experience <span className="text-rose">&amp;</span> Education
      </h2>

      <ol ref={listRef} className="relative">
        {/* Rail: faint track plus a gradient that fills as you scroll */}
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-0 left-[1.25rem] md:left-[15rem] w-px -translate-x-1/2 bg-hairline"
        />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: fill }}
          className="absolute top-2 bottom-0 left-[1.25rem] md:left-[15rem] w-0.5 -translate-x-1/2 origin-top rounded-full bg-gradient-to-b from-brand via-violet to-rose"
        />
        {entries.map((e) => (
          <Chapter key={`${e.org}-${e.role}`} entry={e} />
        ))}
      </ol>
    </div>
  );
}
