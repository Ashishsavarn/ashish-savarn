interface JourneyCardProps {
  year: string;
  title: string;
  description: string;
  technologies: string[];
}

export default function JourneyCard({
  year,
  title,
  description,
  technologies,
}: JourneyCardProps) {
  return (
    <div className="relative border-l-2 border-violet-200 pl-8 py-8">
      <div className="absolute -left-[10px] top-10 w-5 h-5 rounded-full bg-violet-600" />

      <p className="uppercase tracking-[0.3em] text-violet-600 text-sm font-semibold">
        {year}
      </p>

      <h3 className="text-3xl font-black mt-4">
        {title}
      </h3>

      <p className="text-zinc-600 mt-5 leading-8">
        {description}
      </p>

      <div className="flex flex-wrap gap-3 mt-8">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="px-4 py-2 rounded-full bg-zinc-100 text-sm"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}