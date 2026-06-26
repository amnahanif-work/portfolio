import { CSSProperties, ReactNode } from "react";

interface IconChipProps {
  icon: ReactNode;
  color?: string;
  children: ReactNode;
}

function hexToRgb(hex: string): string {
  const normalized = hex.replace(/^#/, "");
  const bigint = parseInt(normalized, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `${r}, ${g}, ${b}`;
}

export default function IconChip({ icon, color = "#FFFFFF", children }: IconChipProps) {
  const rgb = hexToRgb(color);

  return (
    <div
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap text-sm"
      style={
        {
          "--chip-rgb": rgb,
          background: "rgba(var(--chip-rgb), 0.1)",
          color: `rgb(${rgb})`,
        } as CSSProperties
      }
    >
      <span className="flex items-center h-5">{icon}</span>
      <span className="leading-none">{children}</span>
    </div>
  );
}
