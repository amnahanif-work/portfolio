export interface ProjectLink {
  label: string;
  href: string;
  type: "source" | "docs" | "live";
}

export interface Project {
  id: number;
  title: string;
  description: string;
  href: string;
  img: string;
  tags: { label: string; variant: "primary" | "secondary" }[];
  links: ProjectLink[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "EKKO",
    description:
    "A web platform built around a portable vibration-based device for speech training and cognitive learning — covering patient registration, therapist onboarding, appointment scheduling, and admin oversight, serving 400+ users.",  href: "#",
    img: "/images/ekko.png",
    tags: [
      { label: "React", variant: "secondary" },
      { label: "TypeScript", variant: "secondary" },
      { label: "MUI", variant: "secondary" },
      { label: "Redux Toolkit", variant: "secondary" },
      { label: "Node.js", variant: "secondary" },
      { label: "MongoDB", variant: "secondary" },

    ],
    links: [],
  },
  {
    id: 2,
    title: "DXVision",
    description:
      "A research web application for a Generative AI skin tissue analysis platform — users upload tissue sample images and receive AI-generated digitally stained results instantly, with a quota system, authenticated portal, and an admin dashboard for managing access.",
    href: "#",
    img: "/images/dxvision.png",
    tags: [
      { label: "Next.js", variant: "secondary" },
      { label: "TypeScript", variant: "secondary" },
      { label: "Tailwind", variant: "secondary" },
      { label: "Docker", variant: "secondary" },
    ],
    links: [],
  },
  {
    id: 3,
    title: "ProAid",
    description:
      "A technician-customer service platform that connects clients with skilled technicians — covering everything from technician onboarding and profile setup to service booking and job management flows, built entirely on the frontend with full API integration.",
   href: "#",
    img: "/images/proaid.png",
    tags: [
      { label: "React", variant: "secondary" },
      { label: "TypeScript", variant: "secondary" },
      { label: "Tailwind", variant: "secondary" },
    ],
    links: [],
  },
];

export default projects;
