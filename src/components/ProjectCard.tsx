import { Project } from "@/data/projects";
import Chip from "@/components/Chip";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const primaryTags = project.tags.filter((t) => t.variant === "primary");
  const secondaryTags = project.tags.filter((t) => t.variant === "secondary");

  return (
    <div className="grid grid-cols-[clamp(120px,22vw,200px)_1fr] gap-4">
      {/* Thumbnail */}
      <div
        className="rounded-lg overflow-hidden self-start"
        style={{ background: "#111", aspectRatio: "4/3" }}
      >
        {project.img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.img}
            alt={project.title}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span style={{ color: "var(--text-muted)", fontSize: "12px" }}>
              preview
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div>
        <p
          className="font-medium text-[17px] leading-snug"
          style={{ color: "var(--text)" }}
        >
          {project.title}
        </p>

        <p
          className="text-sm mt-1 leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          {project.description}
        </p>

        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {primaryTags.map((tag) => (
              <Chip key={tag.label} color="primary" size="sm">
                {tag.label}
              </Chip>
            ))}
            {secondaryTags.map((tag) => (
              <Chip key={tag.label} color="secondary" size="sm">
                {tag.label}
              </Chip>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
