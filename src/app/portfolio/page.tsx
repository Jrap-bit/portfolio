"use client";

import { useEffect, useState } from "react";
import Hero from "~/app/portfolio/hero";
import CertificationsCarousel from "./Certifications";
import SkillsSection from "./skills";
import PortfolioNavbar from "./portfolio-navbar";
import AboutMeSection from "./about";
import ProjectsSection from "./projects";
import TimelineSection from "./timeline";
import ContactSection from "./contact";
import Footer from "./footer";
import Dock from "./dock";

export default function PortfolioPage() {
  const [showNavbar, setShowNavbar] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("Hero");
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowNavbar(!entry?.isIntersecting),
      { threshold: 0, rootMargin: "-50% 0px 0px 0px" }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  const section = "w-full max-w-6xl mx-auto px-5 sm:px-8 py-20 md:py-28";

  return (
    <div className="relative overflow-x-clip bg-ink text-white">
      {/* One fixed ambient light for the whole page; replaces per-card glow blobs.
          position:fixed works on iOS where background-attachment:fixed does not. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(60rem 40rem at 10% -10%, oklch(0.6 0.14 230 / 0.16), transparent 70%), radial-gradient(50rem 40rem at 108% 45%, oklch(0.6 0.16 305 / 0.14), transparent 70%), radial-gradient(45rem 32rem at 30% 115%, oklch(0.65 0.14 355 / 0.1), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-25 mix-blend-soft-light"
        style={{
          backgroundImage: "url('/textures/noise.svg')",
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
        }}
      />
      <div className="relative z-10 min-h-screen">
        <Dock />

        <section id="Hero" className="min-h-screen flex items-center justify-center">
          <Hero />
        </section>

        {showNavbar && <PortfolioNavbar />}

        <section id="timeline" className={section}>
          <TimelineSection />
        </section>

        <section id="tech" className={section}>
          <SkillsSection />
        </section>

        <section id="certifications" className={section}>
          <CertificationsCarousel />
        </section>

        <section id="projects" className={section}>
          <ProjectsSection />
        </section>

        <section
          id="about"
          className="w-full px-5 sm:px-8 md:px-12 py-20 md:py-28 lg:py-6 lg:h-svh lg:min-h-[760px]"
        >
          <AboutMeSection />
        </section>

        <section id="contact" className={section}>
          <ContactSection />
        </section>

        <Footer />
      </div>
    </div>
  );
}
