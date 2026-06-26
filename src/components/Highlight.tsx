import { ReactNode } from "react";

export default function Highlight({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        background: "var(--primary)",
        color: "var(--secondary)",
        padding: "0 3px",
        borderRadius: "2px",
      }}
    >
      {children}
    </span>
  );
}
