import skillsByGroup from "@/data/skills";
import IconChip from "@/components/IconChip";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills",
  description: "My frontend development skills and toolbox.",
};

export default function SkillsPage() {
  return (
    <div className="py-8">
      <h2 className="text-2xl font-medium" style={{ color: "var(--text)" }}>
        Skills &amp; Stack
      </h2>

      <div className="mt-6 space-y-8">
        {skillsByGroup.map((group) => (
          <div key={group.name}>
            <h3
              className="text-base mb-4"
              style={{ color: "var(--text-muted)" }}
            >
              &gt; {group.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {group.chips.map((chip) => (
                <IconChip key={chip.label} icon={chip.icon} color={chip.color}>
                  {chip.label}
                </IconChip>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
