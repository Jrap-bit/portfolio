"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const certifications = [
  {
    title: "Product Management Basics Certification",
    org: "Pendo.io",
    logo: "/images/certs/pendo.jpg",
    description:
      "Fundamentals of the product manager role, including best practices through the lens of the Product Management Life Cycle.",
    link: "https://www.credly.com/badges/4487f8f5-5dbc-4b53-a796-bf20b2a921c6/public_url",
  },
  {
    title: "Introduction to Cybersecurity",
    org: "Cisco Networking Academy",
    logo: "/images/certs/cisco.png",
    description:
      "Foundational course covering cybersecurity principles, confidentiality, integrity, threat types, and network defense.",
    link: "https://drive.google.com/file/d/1yc78Pu6DBOciSIdtRf6MM5mVyfneYhQS/view?usp=drive_link",
  },
  {
    title: "Ethical Hacker",
    org: "Cisco Networking Academy",
    logo: "/images/certs/cisco.png",
    description:
      "Basics of ethical hacking practices including footprinting, scanning, enumeration, and vulnerabilities.",
    link: "https://drive.google.com/file/d/10C6TIxnw5FMi_0pqVfJQh2vctoMOrnH4/view?usp=sharing",
  },
  {
    title: "Cybersecurity Essentials",
    org: "Cisco Networking Academy",
    logo: "/images/certs/cisco.png",
    description:
      "Intermediate course focusing on access control, firewalls, cryptography, risk management, and endpoint security.",
    link: "https://drive.google.com/file/d/1gUndmMjqSytNO-K12F0Qi8FI-pubUI49/view?usp=drive_link",
  },
  {
    title: "IBM Xlence Advocate",
    org: "IBM",
    logo: "/images/certs/ibm.png",
    description:
      "Internal recognition for cross-team collaboration, technical leadership, and advocacy within IBM's X-Force and SIEM divisions.",
    link: "https://www.credly.com/badges/7b413a86-fb75-4254-aa15-7501b0299136",
  },
  {
    title: "IBM Agile Explorer",
    org: "IBM",
    logo: "/images/certs/ibm.png",
    description:
      "Covers agile values, ceremonies, artifacts, and mindset with IBM's real-world project application.",
    link: "https://www.credly.com/badges/c1e1cf63-3056-4cac-bd25-7d45d8cd6a57",
  },
  {
    title: "Responsive Web Design",
    org: "FreeCodeCamp",
    logo: "/images/certs/freecodecamp.png",
    description:
      "Comprehensive HTML, CSS, Flexbox, and Grid projects demonstrating mobile-first, responsive design.",
    link: "https://www.freecodecamp.org/certification/jrap-bit/responsive-web-design",
  },
  {
    title: "JavaScript Algorithms and Data Structures",
    org: "FreeCodeCamp",
    logo: "/images/certs/freecodecamp.png",
    description:
      "JS fundamentals, ES6+, recursion, regex, and multiple algorithm challenges + projects.",
    link: "https://www.freecodecamp.org/certification/jrap-bit/javascript-algorithms-and-data-structures",
  },
  {
    title: "Network Support and Security",
    org: "Cisco Networking Academy",
    logo: "/images/certs/cisco.png",
    description:
      "Network topologies, troubleshooting, device configuration, and security enforcement best practices.",
    link: "https://drive.google.com/file/d/1UDPR8CgZCJK9B3upXUcwC30lzYp9FXiY/view?usp=drive_link",
  },
];

type Cert = (typeof certifications)[number];

// Issuers in order of first appearance, with counts, for the filter chips
const issuers = certifications.reduce<{ org: string; count: number }[]>((acc, c) => {
  const hit = acc.find((i) => i.org === c.org);
  if (hit) hit.count++;
  else acc.push({ org: c.org, count: 1 });
  return acc;
}, []);

// Two half-masks punch a ticket notch into each side at the perforation line
const NOTCH_Y = "5.25rem";
const passMask = {
  WebkitMask: `radial-gradient(circle 0.6rem at 0 ${NOTCH_Y}, #0000 98%, #000) left / 51% 100% no-repeat, radial-gradient(circle 0.6rem at 100% ${NOTCH_Y}, #0000 98%, #000) right / 51% 100% no-repeat`,
  mask: `radial-gradient(circle 0.6rem at 0 ${NOTCH_Y}, #0000 98%, #000) left / 51% 100% no-repeat, radial-gradient(circle 0.6rem at 100% ${NOTCH_Y}, #0000 98%, #000) right / 51% 100% no-repeat`,
};

function CredentialPass({ title, org, logo, description, link }: Cert) {
  return (
    <motion.a
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title}, issued by ${org}. View credential`}
      style={passMask}
      className="group relative snap-start shrink-0 w-[84%] sm:w-[320px] md:w-[340px] flex flex-col overflow-hidden rounded-[1.25rem] border border-hairline bg-panel/80 transition-colors duration-500 hover:border-violet/45 hover:bg-panel focus-visible:outline-none focus-visible:border-brand"
    >
      {/* Holographic sweep: a light band that crosses the pass on hover, like the foil on a real ID */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(110deg,transparent_35%,oklch(0.85_0.115_205/0.13)_44%,oklch(0.74_0.14_305/0.15)_50%,oklch(0.8_0.12_355/0.12)_56%,transparent_62%)] bg-[length:260%_100%] bg-[position:120%_0] transition-[background-position] duration-[1100ms] ease-[var(--ease-out-expo)] group-hover:bg-[position:-30%_0] group-focus-visible:bg-[position:-30%_0]"
      />

      {/* Stub: issuer */}
      <div className="flex h-[5.25rem] items-center gap-3 px-5">
        <div className="size-10 shrink-0 overflow-hidden rounded-lg bg-white p-1 ring-1 ring-white/10">
          <Image src={logo} alt="" width={40} height={40} className="size-full object-contain" />
        </div>
        <p className="min-w-0 flex-1 truncate text-sm font-medium text-soft">{org}</p>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 text-soft transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
        />
      </div>

      {/* Perforation */}
      <div aria-hidden="true" className="mx-4 border-t border-dashed border-white/15" />

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2.5 px-5 pt-4 pb-6">
        <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-white text-balance line-clamp-2">
          {title}
        </h3>
        <p className="text-[0.9375rem] leading-[1.65] text-soft line-clamp-4">{description}</p>
      </div>
    </motion.a>
  );
}

export default function CertificationsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<string | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [overflows, setOverflows] = useState(true);

  const visible = filter ? certifications.filter((c) => c.org === filter) : certifications;

  // Thumb is moved through the DOM, not state, so scrolling never re-renders the row
  const sync = useCallback(() => {
    const el = trackRef.current;
    const thumb = thumbRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
    setOverflows(max > 4);
    if (thumb) {
      const size = el.clientWidth / el.scrollWidth;
      thumb.style.width = `${size * 100}%`;
      thumb.style.transform = `translateX(${max > 0 ? (el.scrollLeft / max) * ((1 - size) / size) * 100 : 0}%)`;
    }
  }, []);

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
    // wait for the layout animation to settle before measuring
    const t = setTimeout(sync, 500);
    sync();
    window.addEventListener("resize", sync);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", sync);
    };
  }, [filter, sync]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };

  const arrow =
    "hidden md:flex size-10 items-center justify-center rounded-full border border-hairline text-white/80 transition-colors duration-300 hover:border-brand/50 hover:text-brand disabled:opacity-25 disabled:pointer-events-none";
  const chip = (active: boolean) =>
    `inline-flex items-center gap-1.5 h-8 rounded-full border px-3 text-sm transition-colors duration-300 ${
      active
        ? "border-brand bg-brand text-ink font-medium"
        : "border-hairline text-soft hover:border-white/25 hover:text-white"
    }`;

  return (
    <div className="text-white">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="section-title">Certifications <span className="text-rose">&amp;</span> Achievements</h2>
        <div className="flex gap-2 shrink-0">
          <button type="button" aria-label="Previous certificates" className={arrow} disabled={atStart || !overflows} onClick={() => scrollByCard(-1)}>
            <ChevronLeft size={18} />
          </button>
          <button type="button" aria-label="Next certificates" className={arrow} disabled={atEnd || !overflows} onClick={() => scrollByCard(1)}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div role="group" aria-label="Filter by issuer" className="mb-8 flex flex-wrap gap-2">
        <button type="button" aria-pressed={filter === null} className={chip(filter === null)} onClick={() => setFilter(null)}>
          All <span className="tabular-nums opacity-70">{certifications.length}</span>
        </button>
        {issuers.map(({ org, count }) => (
          <button
            key={org}
            type="button"
            aria-pressed={filter === org}
            className={chip(filter === org)}
            onClick={() => setFilter(filter === org ? null : org)}
          >
            {org.replace(" Networking Academy", "")} <span className="tabular-nums opacity-70">{count}</span>
          </button>
        ))}
      </div>

      {/* Bleeds to the page edge so the next pass peeks in on phones */}
      <div
        ref={trackRef}
        onScroll={sync}
        className="cert-carousel-track -mx-5 sm:-mx-8 px-5 sm:px-8 scroll-px-5 sm:scroll-px-8 flex gap-4 overflow-x-auto snap-x snap-mandatory overscroll-x-contain py-1"
        style={{ scrollbarWidth: "none" }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((cert) => (
            <CredentialPass key={cert.title} {...cert} />
          ))}
        </AnimatePresence>
      </div>

      {/* Scroll position rail */}
      <div
        aria-hidden="true"
        className={`mt-6 h-0.5 w-full max-w-xs overflow-hidden rounded-full bg-white/[0.07] transition-opacity duration-300 ${overflows ? "opacity-100" : "opacity-0"}`}
      >
        <div ref={thumbRef} className="h-full rounded-full bg-brand" />
      </div>
    </div>
  );
}
