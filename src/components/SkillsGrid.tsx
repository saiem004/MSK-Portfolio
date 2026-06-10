import { FiGlobe, FiCpu, FiCode, FiDatabase } from "react-icons/fi";

const skills = [
  {
    index: "01",
    title: "Web Development",
    icon: FiGlobe,
    type: "tags" as const,
    tags: ["React.js", "Next.js 14", "Tailwind CSS", "TypeScript", "Framer Motion"],
  },
  {
    index: "02",
    title: "AI & ML",
    icon: FiCpu,
    type: "list" as const,
    items: [
      "LLM Integration (GPT-4)",
      "PyTorch & TensorFlow",
      "Computer Vision",
    ],
  },
  {
    index: "03",
    title: "Languages",
    icon: FiCode,
    type: "columns" as const,
    columns: [
      { label: "MASTERED", value: "Python, JS" },
      { label: "FLUENT", value: "C++, Go, Rust" },
    ],
  },
  {
    index: "04",
    title: "Database Systems",
    icon: FiDatabase,
    type: "description" as const,
    description:
      "Specializing in scalable architecture and high-performance querying across SQL and NoSQL ecosystems.",
    tags: ["POSTGRESQL", "MONGODB", "REDIS"],
  },
];

function SkillsGrid() {
  return (
    <section className="max-w-7xl mx-auto pb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <div
              key={skill.index}
              className="
                relative
                p-8
                min-h-[240px]
                bg-[#0c0f10]/80
                border border-[#474646]
                rounded-lg
                backdrop-blur-sm
                transition-all
                duration-300
                hover:border-[#baf600]/30
              "
            >
              <div className="flex items-start justify-between mb-6">
                <Icon className="text-[#b8c3ff] text-xl" />
                <span
                  className="
                    font-['JetBrains_Mono']
                    text-[10px]
                    text-[#baf600]
                    tracking-[0.1em]
                    px-2 py-1
                    border border-[#baf600]/40
                  "
                >
                  {skill.index}
                </span>
              </div>

              <h3
                className="
                  font-['Playfair_Display']
                  text-[28px]
                  md:text-[32px]
                  font-bold
                  text-white
                  mb-6
                "
              >
                {skill.title}
              </h3>

              {skill.type === "tags" && (
                <div className="flex flex-wrap gap-2">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="
                        px-3 py-1.5
                        border border-[#baf600]/50
                        text-[#baf600]
                        font-['JetBrains_Mono']
                        text-xs
                        rounded-sm
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {skill.type === "list" && (
                <ul className="space-y-3">
                  {skill.items.map((item) => (
                    <li
                      key={item}
                      className="
                        flex
                        items-center
                        gap-3
                        font-['JetBrains_Mono']
                        text-sm
                        text-[#c4c5d9]
                      "
                    >
                      <span className="w-1.5 h-1.5 bg-[#baf600] rounded-full shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {skill.type === "columns" && (
                <div className="grid grid-cols-2 gap-6">
                  {skill.columns.map((col) => (
                    <div key={col.label}>
                      <span
                        className="
                          block
                          font-['JetBrains_Mono']
                          text-[10px]
                          uppercase
                          tracking-[0.2em]
                          text-[#baf600]
                          mb-2
                        "
                      >
                        {col.label}
                      </span>
                      <p
                        className="
                          font-['JetBrains_Mono']
                          text-sm
                          text-[#c4c5d9]
                        "
                      >
                        {col.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {skill.type === "description" && (
                <div className="space-y-4">
                  <p
                    className="
                      font-['JetBrains_Mono']
                      text-sm
                      text-[#c4c5d9]
                      leading-7
                      max-w-md
                    "
                  >
                    {skill.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        className="
                          px-3 py-1.5
                          border border-[#baf600]/50
                          text-[#baf600]
                          font-['JetBrains_Mono']
                          text-[10px]
                          uppercase
                          tracking-[0.05em]
                          rounded-sm
                        "
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default SkillsGrid;
