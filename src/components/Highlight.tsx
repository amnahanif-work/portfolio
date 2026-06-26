import { ReactNode } from "react";

export default function Highlight({ children }: { children: ReactNode }) {
  return (
    <span style={{ color: "var(--secondary)" }}>{children}</span>
  );
}
