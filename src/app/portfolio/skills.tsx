"use client";


export default function SkillsSection() {
  const techSkills = {
    "Core Programming": ["C++", "Python", "Bash"],
    "Frontend": [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "React Router",
      "MUI",
      "Bootstrap"
    ],
    "Backend & Infra": [
      "Node.js",
      "Express.js",
      "Django",
      "MongoDB",
      "MySQL",
      "tRPC",
      "Prisma",
      "Docker"
    ],
    "Tools & Platforms": [
      "Git",
      "VS Code",
      "Selenium",
      "Power BI",
      "Linux",
      "Notion"
    ],
  };

  const pmSkills = {
    "Product Strategy": [
      "Product Roadmapping",
      "Customer Empathy",
      "Prioritization & Strategy",
      "Market Research"
    ],
    "Execution & Collaboration": [
      "Cross-functional Collaboration",
      "Agile & Scrum",
      "UI/UX & Design Thinking"
    ],
    "Design & PM Tools": [
      "Jira",
      "Aha!",
      "Figma",
      "Canva",
      "Photoshop",
      "Illustrator"
    ],
  };

  const groups = [
    { heading: "Engineering", skills: techSkills, tint: "tint-cyan" },
    { heading: "Product", skills: pmSkills, tint: "tint-violet" },
  ];

  return (
    <div>
      <h2 className="section-title mb-12 md:mb-16">
        Skills <span className="text-rose">&amp;</span> Tools
      </h2>

      <div className="flex flex-col gap-14 md:gap-20">
        {groups.map((g) => (
          <section key={g.heading} className={g.tint} aria-labelledby={`skills-${g.heading}`}>
            <h3
              id={`skills-${g.heading}`}
              className="mb-5 flex items-center gap-3 font-display text-2xl md:text-3xl font-semibold tracking-tight text-white"
            >
              <span aria-hidden="true" className="size-2.5 rounded-full bg-[var(--tint)]" />
              {g.heading}
            </h3>
            <ul className="border-t border-hairline">
              {Object.entries(g.skills).map(([group, skills]) => (
                <li
                  key={group}
                  className="group grid gap-x-8 gap-y-3 border-b border-hairline py-5 md:py-6 md:-mx-4 md:px-4 md:grid-cols-[16rem_1fr] md:items-baseline transition-colors duration-500 hover:bg-[color-mix(in_oklch,var(--tint)_5%,transparent)]"
                >
                  <h4 className="font-display text-lg md:text-xl font-semibold tracking-tight text-white/90 transition-colors duration-300 group-hover:text-tint">
                    {group}
                  </h4>
                  <ul className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-hairline bg-white/[0.03] px-3.5 py-1.5 text-[0.9375rem] text-white/85 transition-colors duration-300 group-hover:border-[color-mix(in_oklch,var(--tint)_30%,transparent)] hover:!border-[var(--tint)] hover:text-tint"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
