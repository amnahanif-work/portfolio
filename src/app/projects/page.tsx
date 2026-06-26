import projects from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "A selection of projects I've built.",
};

export default function ProjectsPage() {
  return (
    <div className="py-8">
      <h2 className="text-2xl font-medium mb-8" style={{ color: "var(--text)" }}>
        Projects
      </h2>
      <div className="space-y-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
