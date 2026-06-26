import { CSSProperties, ReactNode } from "react";

interface ChipProps {
  children: ReactNode;
  variant?: "filled" | "outlined";
  color?: "primary" | "secondary" | "neutral";
  size?: "sm" | "md";
}

const colorMap = {
  primary: "255, 45, 120",   // --primary #FF2D78
  secondary: "0, 180, 204",  // --secondary #00B4CC
  neutral: "96, 96, 160",    // --text-muted #6060A0
};

export default function Chip({
  children,
  variant = "filled",
  color = "secondary",
  size = "sm",
}: ChipProps) {
  const rgb = colorMap[color];
  const padding = size === "sm" ? "6px 14px" : "8px 16px";
  const fontSize = size === "sm" ? "12px" : "14px";

  return (
    <span
      className="inline-block rounded-full whitespace-nowrap leading-none font-normal"
      style={
        {
          "--chip-rgb": rgb,
          background:
            variant === "outlined"
              ? "transparent"
              : "rgba(var(--chip-rgb), 0.1)",
          color: `rgb(${rgb})`,
          border:
            variant === "outlined" ? `1px solid rgb(${rgb})` : "none",
          padding,
          fontSize,
        } as CSSProperties
      }
    >
      {children}
    </span>
  );
}
