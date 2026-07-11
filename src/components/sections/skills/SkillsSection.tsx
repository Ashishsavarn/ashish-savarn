import { skills } from "@/data/skills";
import SkillCategory from "./SkillCategory";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-8 py-40"
    >
      <p className="uppercase tracking-[0.3em] text-violet-600 font-semibold">
        Tech Stack
      </p>

      <h2 className="text-6xl md:text-7xl font-black mt-6">
        Engineering Across
        <br />
        the Entire Stack.
      </h2>

      <p className="mt-8 text-zinc-600 max-w-3xl text-lg leading-8">
        My expertise spans frontend engineering, backend systems,
        AI/ML, databases, and modern development tools used to
        build scalable software products.
      </p>

      <div className="mt-24">
        {skills.map((category) => (
          <SkillCategory
            key={category.title}
            {...category}
          />
        ))}
      </div>
    </section>
  );
}