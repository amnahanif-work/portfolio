import NavTabs from "@/components/NavTabs";
import Banner from "@/components/Banner";
import Image from "next/image";

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 19.59" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9.97 0C4.45 0 0 4.48 0 10.04C0 14.48 2.85 18.24 6.81 19.57C7.31 19.67 7.49 19.35 7.49 19.09C7.49 18.85 7.47 18.05 7.47 17.22C4.7 17.82 4.12 16.03 4.12 16.03C3.68 14.86 3.02 14.56 3.02 14.56C2.11 13.95 3.08 13.95 3.08 13.95C4.09 14.01 4.62 14.98 4.62 14.98C5.51 16.51 6.94 16.08 7.52 15.81C7.6 15.16 7.87 14.71 8.15 14.46C5.94 14.23 3.61 13.37 3.61 9.51C3.61 8.41 4.01 7.51 4.63 6.81C4.53 6.56 4.19 5.53 4.73 4.15C4.73 4.15 5.57 3.89 7.47 5.18C8.29 4.96 9.12 4.85 9.97 4.85C10.81 4.85 11.67 4.97 12.46 5.18C14.36 3.89 15.2 4.15 15.2 4.15C15.74 5.53 15.4 6.56 15.3 6.81C15.94 7.51 16.32 8.41 16.32 9.51C16.32 13.37 13.99 14.21 11.76 14.46C12.13 14.78 12.44 15.38 12.44 16.33C12.44 17.67 12.42 18.75 12.42 19.09C12.42 19.35 12.61 19.67 13.1 19.57C17.06 18.24 19.92 14.48 19.92 10.04C19.94 4.48 15.46 0 9.97 0Z" fill="currentColor" fillRule="evenodd"/>
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="2" y="9" width="4" height="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
      <path d="M2 7l10 7 10-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15 3h6v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 14L21 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function SuitcaseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="7" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
      <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" stroke="currentColor" strokeWidth="2"/>
      <line x1="12" y1="12" x2="12" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="2"/>
    </svg>
  );
}

export default function ProfileHeader() {
  return (
    <div>
      {/* Banner — interactive stars + glow on hover */}
      <Banner />

      {/* Profile content — inner max-width container */}
      <div className="max-w-160 mx-auto px-4">
        {/* Avatar + name row — negative margin pulls row up so avatar overlaps banner by half */}
        <div
          className="flex items-center gap-4.5 mb-5"
          style={{
            marginTop: "calc(90px / -2)",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            className="relative w-26 h-26 rounded-full overflow-hidden shrink-0"
            style={{ border: "3px solid var(--bg)" }}
          >
            <Image
              src="/images/profile-2.jpg"
              // src="/images/profile.png"
              alt="Amna Hanif"
              fill
              className="object-cover"
            />
          </div>

          <div>
            <h1
              className="text-xl font-medium leading-tight mb-1"
              style={{ color: "var(--text)" }}
            >
              Amna Hanif
            </h1>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              Frontend Developer
            </p>
          </div>
        </div>

        {/* Short bio */}
        <p
          className="text-sm mt-5 leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          Frontend developer building production web apps with React and
          Next.js. Currently pursuing MS in Artificial Intelligence while
          working full-time.{" "}
        </p>

        {/* Social links */}
        <div className="flex items-center flex-wrap gap-6 mt-5">
          {/* <span
            className="inline-flex items-center gap-2 text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            <SuitcaseIcon />
            Available
          </span> */}

          <a
            href="https://github.com/amnahanif-work"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm transition-colors"
            style={{ color: "var(--text-muted)", textDecoration: "none" }}
          >
            <GithubIcon />
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/ui-amnahanif"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm transition-colors"
            style={{ color: "var(--text-muted)", textDecoration: "none" }}
          >
            <LinkedInIcon />
            LinkedIn
          </a>

          <a
            href="mailto:amnahanif.work@gmail.com"
            className="inline-flex items-center gap-2 text-sm transition-colors"
            style={{ color: "var(--text-muted)", textDecoration: "none" }}
          >
            <EmailIcon />
            Email
          </a>

          <a
            href="/AMNA_RESUME.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm transition-colors"
            style={{ color: "var(--text-muted)", textDecoration: "none" }}
          >
            <ExternalLinkIcon />
            Resume
          </a>
        </div>

        {/* Navigation tabs */}
        <NavTabs />
      </div>
    </div>
  );
}
