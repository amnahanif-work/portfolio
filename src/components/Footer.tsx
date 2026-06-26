import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="mt-12 flex items-center justify-between px-6 py-3 rounded text-sm max-sm:flex-col-reverse max-sm:gap-4 max-sm:py-5"
      style={{
        background: "rgba(255, 45, 120, 0.07)",
        color: "var(--text-muted)",
      }}
    >
      <span>Amna Hanif © {year}</span>

      <nav className="flex items-center gap-4">
        {[
          { href: "/", label: "About" },
          { href: "/skills", label: "Skills" },
          { href: "/projects", label: "Projects" },
        ].map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="transition-colors"
            style={{ color: "var(--text-muted)", textDecoration: "none" }}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
