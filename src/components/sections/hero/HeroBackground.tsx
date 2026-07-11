import { motion } from "framer-motion";

export default function HeroBackground() {
  return (
    <>
      {/* Main Background */}
      <div className="absolute inset-0 bg-[#FAFAFA]" />

      {/* Center Glow */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.45, 0.6, 0.45],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="
        absolute
        left-1/2
        top-1/2
        w-[800px]
        h-[800px]
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        bg-violet-500/10
        blur-[140px]
        "
      />

      {/* Top Right Glow */}

      <div
        className="
        absolute
        right-[-150px]
        top-[-150px]
        w-[500px]
        h-[500px]
        rounded-full
        bg-purple-400/10
        blur-[120px]
        "
      />

      {/* Bottom Left Glow */}

      <div
        className="
        absolute
        left-[-200px]
        bottom-[-150px]
        w-[500px]
        h-[500px]
        rounded-full
        bg-fuchsia-300/10
        blur-[140px]
        "
      />
    </>
  );
}