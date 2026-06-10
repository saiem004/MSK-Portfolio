import WorksHero from "../components/works/WorksHero";
import ProjectCard from "../components/works/ProjectCard";
import WorksCTA from "../components/works/WorksCTA";

const projects = [
  {
    category: "AI & FULLSTACK",
    title: "CALTRACK",
    subtitle: "AI-Powered Calorie Tracker",
    description:
      "An intelligent nutrition platform that uses computer vision to identify food items and estimate caloric intake in real time, backed by a full MERN stack and FastAPI microservices.",
    tags: ["MERN", "FAST-API", "CNN MODELS"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    imageLeft: true,
  },
  {
    category: "ENTERPRISE SYSTEM",
    title: "Health Care Management System",
    description:
      "A comprehensive hospital management platform handling patient records, appointment scheduling, billing, and staff coordination with role-based access control.",
    tags: ["REACT", "NODE.JS", "MONGODB"],
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop",
    imageLeft: false,
  },
  {
    category: "CREATIVE TECH",
    title: "Personal Portfolio Website",
    description:
      "A developer-centric portfolio with neo-brutalist aesthetics, terminal-inspired UI patterns, and motion design — engineered to showcase technical depth and creative vision.",
    tags: ["REACT", "TAILWIND CSS", "FRAMER MOTION"],
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop",
    imageLeft: true,
  },
];

function WorksPage() {
  return (
    <div className="pb-8">
      <WorksHero />

      <div className="max-w-7xl mx-auto space-y-10 pb-16">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>

      <WorksCTA />
    </div>
  );
}

export default WorksPage;
