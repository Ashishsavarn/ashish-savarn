import { motion } from "framer-motion";

export default function HeroButtons() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.9,
        duration: 0.8,
      }}
      className="
      relative
      z-30
      mt-10
      flex
      flex-col
      sm:flex-row
      items-center
      justify-center
      gap-5
      "
    >
      {/* View Projects */}

      <motion.a
        href="#projects"
        whileHover={{
          scale: 1.05,
        }}
        whileTap={{
          scale: 0.97,
        }}
        className="
        px-8
        py-4
        rounded-full
        bg-black
        text-white
        font-semibold
        shadow-lg
        transition-all
        duration-300
        hover:shadow-2xl
        "
      >
        View Projects
      </motion.a>

      {/* Resume */}

      <motion.a
        href="/resume.pdf"
        download
        whileHover={{
          scale: 1.05,
        }}
        whileTap={{
          scale: 0.97,
        }}
        className="
        px-8
        py-4
        rounded-full
        border
        border-black
        text-black
        font-semibold
        transition-all
        duration-300
        hover:bg-black
        hover:text-white
        "
      >
        Download Resume
      </motion.a>
    </motion.div>
  );
}