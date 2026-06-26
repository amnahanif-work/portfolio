"use client";

export default function CtaBanner() {
  return (
    <div
      className="mt-8 flex items-center justify-between px-6 py-2 rounded"
      style={{
        background: "#15c7e5",
      }}
    >
      <h2 className="text-xl tracking-wider font-medium " style={{ color: "var(--text)" }}>
       Got a vision?
      </h2>
      <a
        href="mailto:amnahanif.work@gmail.com"
        className="text-sm font-medium px-5 py-2 rounded-full border-2 transition-colors"
        style={{ color: "var(--text)", borderColor: "var(--text)" }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = "rgba(255,255,255,0.2)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = "transparent")
        }
      >
      Let&apos;s build it.
      </a>
    </div>
  );
}
