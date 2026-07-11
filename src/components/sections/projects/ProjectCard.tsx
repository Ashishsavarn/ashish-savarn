import { motion } from "framer-motion";
import BrowserMockup from "./BrowserMockup";

interface ProjectProps {
  index: number;
  year:string;
  category:string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  live: string;
  reverse?: boolean;
}

export default function ProjectCard({
  index,
  year,
  category,
  title,
  subtitle,
  description,
  image,
  technologies,
  github,
  live,
  reverse = false,
}: ProjectProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className={`
        grid
        lg:grid-cols-2
        gap-16
        items-center
        py-28
        ${reverse ? "lg:[&>*:first-child]:order-2" : ""}
      `}
    >
      {/* Left */}
<div>
  {/* Project Number */}
  <p className="text-zinc-300 text-7xl font-black mb-8">
    0{index}
  </p>

  {/* Metadata */}
  <div className="mb-5">
    <p
      className="
      uppercase
      tracking-[0.35em]
      text-violet-600
      text-sm
      font-semibold
      "
    >
      {year}
    </p>

    <p
      className="
      mt-2
      uppercase
      tracking-[0.2em]
      text-zinc-400
      text-xs
      "
    >
      {category}
    </p>
  </div>

  {/* Title */}
  <h2 className="text-5xl font-black">
    {title}
  </h2>

  {/* Subtitle */}
  <p className="text-xl text-zinc-500 mt-3 font-medium">
    {subtitle}
  </p>

  {/* Description */}
  <p className="mt-8 text-zinc-600 leading-8">
    {description}
  </p>

  {/* Tech Stack */}
  <div className="flex flex-wrap gap-3 mt-10">
    {technologies.map((tech) => (
      <span
        key={tech}
        className="
        px-4
        py-2
        rounded-full
        border
        border-zinc-300
        text-sm
        hover:border-violet-500
        transition
        "
      >
        {tech}
      </span>
    ))}
  </div>

  {/* Buttons */}
  <div className="flex gap-4 mt-10 flex-wrap">
    <a
      href={live}
      className="
      px-6
      py-3
      rounded-full
      bg-black
      text-white
      hover:scale-105
      transition
      "
    >
      View Project →
    </a>

    <a
      href={github}
      className="
      px-6
      py-3
      rounded-full
      border
      border-zinc-300
      hover:border-violet-500
      transition
      "
    >
      GitHub
    </a>
  </div>
</div>

      {/* Right */}
      <BrowserMockup
        image={image}
        title={title}
      />
    </motion.div>
  );
}