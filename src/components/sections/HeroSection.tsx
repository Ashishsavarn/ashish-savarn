import { personalInfo } from "@/data/portfolio-data";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full bg-[#FAFAFA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 md:px-16 h-screen flex flex-col justify-center relative">

        {/* First Name */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-black uppercase leading-none tracking-[-0.08em]
          text-[clamp(4rem,12vw,10rem)] text-[#111111]"
        >
          {personalInfo.name.split(" ")[0]}
        </motion.h1>

        {/* Hero Image Placeholder */}
        <div className="absolute inset-0 flex justify-center items-end pointer-events-none">
          <div className="w-[420px] h-[720px] rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
            Hero Image
          </div>
        </div>

        {/* Last Name */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-black uppercase leading-none tracking-[-0.08em]
          text-right mt-auto
          text-[clamp(4rem,12vw,10rem)] text-[#111111]"
        >
          {personalInfo.name.split(" ")[1]}
        </motion.h1>

      </div>
    </section>
  );
}