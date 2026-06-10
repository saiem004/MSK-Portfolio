import type { ReactNode } from "react";
import { FiMousePointer, FiZap, FiLayers, FiSettings } from "react-icons/fi";
import { FaRocket } from "react-icons/fa6";
import { MdMonitor } from "react-icons/md";

type TimelineEntry = {
  side: "left" | "right";
  date: string;
  company: string;
  role: string;
  accent: "green" | "blue";
  icon: ReactNode;
  missions?: { icon: ReactNode; text: string }[];
  tags: string[];
};

const entries: TimelineEntry[] = [
  {
    side: "left",
    date: "MAR 2024 – PRESENT",
    company: "Ark Intelligence",
    role: "Frontend Developer Intern",
    accent: "green",
    icon: <FaRocket size={14} />,
    missions: [
      {
        icon: <FiMousePointer size={14} />,
        text: "Converted complex Figma designs into pixel-perfect, responsive React components with TypeScript.",
      },
      {
        icon: <FiZap size={14} />,
        text: "Optimized application performance, reducing load times and improving Core Web Vitals scores.",
      },
    ],
    tags: ["REACT", "TYPESCRIPT", "TAILWIND"],
  },
  {
    side: "right",
    date: "JUN 2023 – JAN 2024",
    company: "Star Automation",
    role: "Web Developer Intern",
    accent: "blue",
    icon: <MdMonitor size={16} />,
    missions: [
      {
        icon: <FiLayers size={14} />,
        text: "Developed modules for HMS and ERP systems including patient management and inventory tracking.",
      },
      {
        icon: <FiSettings size={14} />,
        text: "Streamlined administrative workflows, reducing manual data entry and improving system reliability.",
      },
    ],
    tags: ["JAVASCRIPT", "PHP", "SQL"],
  },
];

function ExperienceCard({ entry }: { entry: TimelineEntry }) {
  const isGreen = entry.accent === "green";
  const accentText = isGreen ? "text-[#baf600]" : "text-[#2e5bff]";
  const tagStyle = isGreen
    ? "border-[#baf600]/40 text-[#baf600]"
    : "border-[#2e5bff]/40 text-[#2e5bff]";

  return (
    <div
      className={`
        relative
        w-full lg:w-[calc(50%-40px)]
        ${entry.side === "left" ? "lg:mr-auto" : "lg:ml-auto"}
      `}
    >
      <div
        className="
          border-2 border-[#2e5bff]
          bg-[#0c0f10]/80
          p-8
          shadow-[0_0_30px_rgba(46,91,255,0.15)]
        "
      >
        <span
          className={`
            font-['JetBrains_Mono']
            text-[10px]
            uppercase
            tracking-[0.2em]
            ${accentText}
            block
            mb-4
          `}
        >
          {entry.date}
        </span>

        <h3
          className="
            font-['Playfair_Display']
            text-[28px]
            md:text-[32px]
            font-bold
            text-[#b8c3ff]
            mb-1
          "
        >
          {entry.company}
        </h3>

        <p
          className="
            font-['JetBrains_Mono']
            text-sm
            text-[#c4c5d9]
            mb-6
          "
        >
          {entry.role}
        </p>

        {entry.missions && (
          <div className="mb-6">
            <span
              className="
                font-['JetBrains_Mono']
                text-[10px]
                uppercase
                tracking-[0.2em]
                text-white/50
                block
                mb-4
              "
            >
              Key Missions
            </span>

            <ul className="space-y-4">
              {entry.missions.map((mission) => (
                <li
                  key={mission.text}
                  className="flex items-start gap-3 font-['JetBrains_Mono'] text-sm text-[#c4c5d9] leading-6"
                >
                  <span className={`mt-0.5 shrink-0 ${accentText}`}>
                    {mission.icon}
                  </span>
                  {mission.text}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className={`
                px-3 py-1
                border
                font-['JetBrains_Mono']
                text-[10px]
                uppercase
                tracking-[0.1em]
                ${tagStyle}
              `}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div
        className={`
          hidden lg:flex
          absolute top-8
          items-center justify-center
          w-10 h-10
          rounded-full
          border-2
          bg-[#111415]
          z-10
          ${entry.side === "left" ? "-right-[60px]" : "-left-[60px]"}
          ${isGreen ? "border-[#baf600] text-[#baf600]" : "border-[#2e5bff] text-[#2e5bff]"}
        `}
      >
        {entry.icon}
      </div>
    </div>
  );
}

function ExperienceTimeline() {
  return (
    <section className="max-w-7xl mx-auto pb-24 relative">
      <div
        className="
          hidden lg:block
          absolute left-1/2 top-0 bottom-0
          w-[2px]
          -translate-x-1/2
          bg-gradient-to-b
          from-[#baf600]
          via-[#2e5bff]
          to-[#2e5bff]/30
        "
      />

      <div className="space-y-16 lg:space-y-24">
        <ExperienceCard entry={entries[0]} />

        <div className="relative">
          <div
            className="
              border-2 border-[#474646]
              overflow-hidden
              bg-[#111415]
              max-w-4xl mx-auto
            "
          >
            <img
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa90?w=1200&h=500&fit=crop"
              alt="Development environment"
              className="w-full h-[220px] md:h-[280px] object-cover opacity-80"
            />
          </div>

          <p
            className="
              text-center
              mt-6
              font-['JetBrains_Mono']
              text-[10px]
              uppercase
              tracking-[0.3em]
              text-[#baf600]
            "
          >
            Location: Remote / Hybrid
          </p>
        </div>

        <ExperienceCard entry={entries[1]} />
      </div>
    </section>
  );
}

export default ExperienceTimeline;
