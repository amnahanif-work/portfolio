import { CSSProperties, ReactNode } from "react";

interface ChipProps {
  children: ReactNode;
  variant?: "filled" | "outlined";
  color?: "primary" | "secondary" | "neutral";
  size?: "sm" | "md";
}

export default function Chip({
  children,
  variant = "filled",
  color = "secondary",
  size = "sm",
}: ChipProps) {
  const padding = size === "sm" ? "6px 14px" : "8px 16px";
  const fontSize = size === "sm" ? "12px" : "14px";

  const styles: CSSProperties = { padding, fontSize };

  if (color === "primary") {
    styles.background = variant === "outlined" ? "transparent" : "var(--primary)";
    styles.color = "#111111";
    styles.border = variant === "outlined" ? "1px solid var(--primary)" : "none";
  } else if (color === "secondary") {
    styles.background = variant === "outlined" ? "transparent" : "var(--bg-elevated)";
    styles.color = "var(--text-muted)";
    styles.border = variant === "outlined" ? "1px solid var(--text-muted)" : "1px solid transparent";
  } else {
    styles.background = variant === "outlined" ? "transparent" : "var(--bg-elevated)";
    styles.color = "var(--text-muted)";
    styles.border = "1px solid transparent";
  }

  return (
    <span
      className="inline-block rounded-full whitespace-nowrap leading-none font-normal"
      style={styles}
    >
      {children}
    </span>
  );
}
