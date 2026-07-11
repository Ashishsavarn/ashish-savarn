import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section
      id="Work"
      className="max-w-7xl mx-auto px-8 py-32"
    >
      <p className="uppercase tracking-[0.3em] text-violet-600 font-semibold">
        Featured Work
      </p>

      <h2 className="text-6xl font-black mt-5">
        Selected Projects
      </h2>

      <p className="text-zinc-500 mt-6 max-w-2xl leading-8">
        AI-powered products engineered across healthcare,
        cybersecurity and developer tooling.
      </p>

      <div className="mt-24">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            index={i + 1}
            reverse={i % 2 !== 0}
            {...project}
          />
        ))}
      </div>
    </section>
  );
}