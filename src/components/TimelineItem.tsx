import { WorkExperienceItem } from "@/data/workExperience";
import Chip from "@/components/Chip";

export default function TimelineItem({ item }: { item: WorkExperienceItem }) {
  return (
    <div className="grid grid-cols-[88px_1fr] gap-x-5">
      {/* Date column */}
      <div
        className="text-sm pt-0.5 leading-snug"
        style={{ color: "var(--text-muted)" }}
      >
        {item.date}
      </div>

      {/* Content column */}
      <div>
        <h3
          className="text-base font-normal leading-snug"
          style={{ color: "var(--text)" }}
        >
          {item.title}
          {item.company && (
            <span style={{ color: "var(--text-muted)" }}>
              {" "}— {item.company}
            </span>
          )}
        </h3>

        <div
          className="text-sm mt-2 leading-relaxed space-y-1"
          style={{ color: "var(--text-muted)" }}
        >
          {item.description.split("\n").map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {item.tags.map((tag) => (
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
