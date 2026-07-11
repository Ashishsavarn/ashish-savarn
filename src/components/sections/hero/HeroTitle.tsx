import { motion } from "framer-motion";

export default function HeroTitle() {
  return (
    <>
      {/* Top Name */}
      <motion.h1
        initial={{ opacity: 0, y: -60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="
        absolute
        top-12
        left-1/2
        -translate-x-1/2
        text-[clamp(4rem,14vw,10rem)]
        font-black
        tracking-[-0.08em]
        leading-none
        uppercase
        text-neutral-900
        select-none
        pointer-events-none
        z-10
        "
      >
        ASHISH
      </motion.h1>

      {/* Bottom Name */}
      <motion.h1
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.9,
          delay: 0.15,
        }}
        className="
        absolute
        bottom-8
        left-1/2
        -translate-x-1/2
        text-[clamp(4rem,14vw,10rem)]
        font-black
        tracking-[-0.08em]
        leading-none
        uppercase
        text-neutral-900
        select-none
        pointer-events-none
        z-10
        "
      >
        SAVARN
      </motion.h1>
    </>
  );
}