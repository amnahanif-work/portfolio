import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiMui,
  SiHtml5,
  SiCss,
  SiSass,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiSupabase,
  SiGraphql,
  SiGit,
  SiDocker,
  SiVercel,
  SiGooglecloud,
  SiFigma,
  SiSlack,
  SiClickup,
} from "react-icons/si";
import { DiVisualstudio } from "react-icons/di";

interface SkillChip {
  label: string;
  color: string;
  icon: React.ReactElement;
}

interface SkillGroup {
  name: string;
  title: string;
  chips: SkillChip[];
}

const skillsByGroup: SkillGroup[] = [
  {
    name: "languages",
    title: "Programming languages",
    chips: [
      { label: "TypeScript", color: "#3178C6", icon: <SiTypescript size={18} /> },
      { label: "JavaScript", color: "#F7DF1E", icon: <SiJavascript size={18} /> },
      { label: "Python", color: "#3776AB", icon: <SiPython size={18} /> },
    ],
  },
  {
    name: "frontend",
    title: "Front end",
    chips: [
      { label: "React", color: "#61DAFB", icon: <SiReact size={18} /> },
      { label: "Next.js", color: "#888888", icon: <SiNextdotjs size={18} /> },
      { label: "Tailwind", color: "#06B6D4", icon: <SiTailwindcss size={18} /> },
      { label: "MUI", color: "#007FFF", icon: <SiMui size={18} /> },
      { label: "HTML", color: "#E34F26", icon: <SiHtml5 size={18} /> },
      { label: "CSS", color: "#1572B6", icon: <SiCss size={18} /> },
      { label: "SCSS", color: "#CC6699", icon: <SiSass size={18} /> },
      { label: "Redux", color: "#764ABC", icon: <SiRedux size={18} /> },
      { label: "Redux Toolkit", color: "#764ABC", icon: <SiRedux size={18} /> },
    ],
  },
  {
    name: "backend",
    title: "Back end & databases",
    chips: [
      { label: "Node.js", color: "#5FA04E", icon: <SiNodedotjs size={18} /> },
      { label: "Express", color: "#888888", icon: <SiExpress size={18} /> },
      { label: "MongoDB", color: "#47A248", icon: <SiMongodb size={18} /> },
      { label: "Firebase", color: "#DD2C00", icon: <SiFirebase size={18} /> },
      { label: "Supabase", color: "#3ECF8E", icon: <SiSupabase size={18} /> },
      { label: "GraphQL", color: "#E10098", icon: <SiGraphql size={18} /> },
    ],
  },
  {
    name: "tools",
    title: "Tools & platforms",
    chips: [
      { label: "Git", color: "#F05032", icon: <SiGit size={18} /> },
      { label: "Docker", color: "#2496ED", icon: <SiDocker size={18} /> },
      { label: "Vercel", color: "#555555", icon: <SiVercel size={18} /> },
      { label: "GCP", color: "#4285F4", icon: <SiGooglecloud size={18} /> },
      { label: "Figma", color: "#F24E1E", icon: <SiFigma size={18} /> },
      { label: "VS Code", color: "#007ACC", icon: <DiVisualstudio size={18} /> },
      { label: "Slack", color: "#4A154B", icon: <SiSlack size={18} /> },
      { label: "ClickUp", color: "#7B68EE", icon: <SiClickup size={18} /> },
    ],
  },
];

export default skillsByGroup;
