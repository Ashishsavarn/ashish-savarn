import { motion, useMotionValue, useSpring } from "framer-motion";

export default function HeroImage() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const x = useSpring(mouseX, {
    stiffness: 120,
    damping: 20,
    });

    const y = useSpring(mouseY, {
    stiffness: 120,
    damping: 20,
    });

    const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>
    ) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    mouseX.set((px - rect.width / 2) / 30);
    mouseY.set((py - rect.height / 2) / 30);
    };

    const reset = () => {
    mouseX.set(0);
    mouseY.set(0);
    };
  return (
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={reset}
        className="
        absolute
        left-[54%]
        top-[69%]
        -translate-x-1/2
        -translate-y-1/2
        z-20
        "
      >
      {/* Purple Glow */}
      <div
        className="
        absolute
        inset-0
        w-[500px]
        h-[500px]
        rounded-full
        bg-violet-500/8
        blur-[160px]
        -z-10
        left-1/2
        top-1/2
        -translate-x-1/2
        -translate-y-1/2
        "
      />

      {/* Portrait */}
      <motion.img
        style={{
            x,
            y,
        }}
        src="/hero.png"
        alt="Ashish Kumar Savarn"
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 1,
          delay: 0.3,
        }}
        className="
        w-[180px]
        md:w-[230px]
        lg:w-[240px]
        xl:w-[275px]
        object-contain
        pointer-events-none
        drop-shadow-[0_40px_60px_rgba(0,0,0,0.18)]
        "
      />
    </div>
  );
}