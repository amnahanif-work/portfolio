"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
];

export default function NavTabs() {
  const pathname = usePathname();

  const activeIndex = tabs.findIndex((t) => t.href === pathname);
  const indicatorLeft = activeIndex >= 0 ? `${(activeIndex / tabs.length) * 100}%` : "0%";
  const indicatorWidth = `${100 / tabs.length}%`;

  return (
    <div
      className="relative mt-10"
      style={{ borderBottom: "1px solid var(--bg-elevated)" }}
    >
      <div className="grid" style={{ gridTemplateColumns: `repeat(${tabs.length}, 1fr)` }}>
        {tabs.map((tab) => {
          const isActive = tab.href === pathname;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="py-3 text-center text-sm transition-colors"
              style={{
                color: isActive ? "var(--text)" : "var(--text-muted)",
                textDecoration: "none",
              }}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {/* Sliding underline indicator */}
      <div
        className="absolute bottom-0 h-[3px] transition-all duration-300"
        style={{
          background: "var(--primary)",
          left: indicatorLeft,
          width: indicatorWidth,
        }}
      />
    </div>
  );
}
