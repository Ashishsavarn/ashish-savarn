import { motion } from "framer-motion";

export default function HeroInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.6,
        duration: 0.8,
      }}
      className="
      relative
      z-30
      mt-[280px]
      max-w-4xl
      text-center
      px-6
      "
    >
      {/* Small Tag */}

      <p
        className="
        uppercase
        tracking-[0.45em]
        text-xs
        md:text-sm
        text-neutral-500
        mb-6
      "
      >
        Software Engineer
      </p>

      {/* Heading */}

      <h1
        className="
        text-4xl
        md:text-6xl
        font-black
        leading-tight
        text-neutral-900
      "
      >
        Building AI Products
        <br />
        that People Love.
      </h1>

      {/* Description */}

      <p
        className="
        mt-8
        text-lg
        md:text-xl
        text-neutral-600
        leading-8
        max-w-3xl
        mx-auto
      "
      >
        Full Stack Developer & AI/ML Engineer creating scalable
        web applications, intelligent systems, and elegant digital
        experiences.
      </p>
    </motion.div>
  );
}