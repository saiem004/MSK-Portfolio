import { FiCode, FiDatabase, FiPenTool, FiTerminal } from "react-icons/fi";

const skillCategories = [
  {
    icon: FiCode,
    title: "FRONTEND",
    skills: "Next.js, React, Tailwind CSS, Motion",
  },
  {
    icon: FiDatabase,
    title: "BACKEND",
    skills: "Node.js, Express, MongoDB, PostgreSQL",
  },
  {
    icon: FiPenTool,
    title: "DESIGN",
    skills: "Figma, UI/UX, Prototyping, Design Systems",
  },
  {
    icon: FiTerminal,
    title: "TOOLS",
    skills: "Git, Docker, VS Code, Linux CLI",
  },
];

function TechnicalArsenal() {
  return (
    <section className="max-w-7xl mx-auto pb-24">
      <div className="flex items-center gap-6 mb-12">
        <div className="flex-1 h-[2px] bg-[#474646]" />
        <h2
          className="
            font-['Playfair_Display']
            text-[32px]
            md:text-[40px]
            font-bold
            text-white
            whitespace-nowrap
          "
        >
          TECHNICAL ARSENAL
        </h2>
        <div className="flex-1 h-[2px] bg-[#474646]" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillCategories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.title}
              className="
                relative
                p-8
                min-h-[200px]
                bg-[#0c0f10]/80
                border border-[#474646]
                border-b-4 border-r-4 border-b-[#2e5bff] border-r-[#2e5bff]
                flex flex-col
                gap-4
                transition-all
                duration-300
                hover:border-[#2e5bff]/60
              "
            >
              <Icon className="text-[#baf600] text-2xl" />

              <h3
                className="
                  font-['JetBrains_Mono']
                  text-xs
                  uppercase
                  tracking-[0.2em]
                  text-[#baf600]
                "
              >
                {category.title}
              </h3>

              <p
                className="
                  font-['JetBrains_Mono']
                  text-sm
                  text-[#c4c5d9]
                  leading-7
                "
              >
                {category.skills}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default TechnicalArsenal;
