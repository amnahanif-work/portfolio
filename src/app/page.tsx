import Highlight from "@/components/Highlight";
import TimelineItem from "@/components/TimelineItem";
import CtaBanner from "@/components/CtaBanner";
import workExperience from "@/data/workExperience";

export default function HomePage() {
  return (
    <div className="py-8">
      {/* Bio */}
      <h2 className="text-2xl font-medium" style={{ color: "var(--text)" }}>
        Hi, I'm Amna 👋
      </h2>

      <div
        className="mt-4 text-sm leading-relaxed space-y-3"
        style={{ color: "var(--text-muted)" }}
      >
        <p>
          Building things for the web is what I do — currently as a frontend
          developer at <Highlight>RISETech</Highlight>, shipping production apps
          with <Highlight>React.js</Highlight>, <Highlight>Next.js</Highlight>,
          and <Highlight>TypeScript</Highlight>.
        </p>
        <p>
          I work across the full frontend lifecycle — translating Figma designs
          into responsive interfaces, integrating REST APIs, and deploying on
          cloud platforms. Outside of work, I&apos;m pursuing an{" "}
          <Highlight>MS in Artificial Intelligence</Highlight> at NUST,
          exploring where intelligent systems meet great user experience.
        </p>
      </div>

      {/* CTA */}
      <CtaBanner />

      {/* Work Experience */}
      <h2
        className="text-2xl font-medium mt-12 mb-6"
        style={{ color: "var(--text)" }}
      >
        Work experience
      </h2>

      <div className="space-y-8">
        {workExperience.map((item, i) => (
          <TimelineItem key={i} item={item} />
        ))}
      </div>
    </div>
  );
}
