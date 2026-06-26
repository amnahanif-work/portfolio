export interface WorkExperienceItem {
  title: string;
  company?: string;
  description: string;
  date: string;
  tags: { label: string }[];
}

const workExperience: WorkExperienceItem[] = [
  {
    title: "Frontend Developer",
    company: "RISETech",
    description:
      "Building and maintaining production web applications for real clients across healthcare, AI research, and service platforms.\nDeveloping responsive, accessible interfaces and managing frontend flows from design to deployment.\nIntegrating REST APIs and third-party services, and deploying applications on cloud platforms.",
    date: "Oct 2023 - present",
    tags: [
      { label: "React.js" },
      { label: "Next.js" },
      { label: "TypeScript" },
      { label: "Tailwind" },
      { label: "MUI" },
      { label: "Node.js" },
      { label: "MongoDB" },
      { label: "Docker" },
      { label: "GCP" },
    ],
  },
];

export default workExperience;
