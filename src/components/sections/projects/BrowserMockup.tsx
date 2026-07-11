import { motion } from "framer-motion";

interface BrowserMockupProps {
  image: string;
  title: string;
}

export default function BrowserMockup({
  image,
  title,
}: BrowserMockupProps) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        rotateX: 3,
        rotateY: -3,
      }}
      transition={{ duration: 0.4 }}
      className="
      relative
      rounded-[24px]
      overflow-hidden
      border
      border-zinc-200
      bg-white
      shadow-[0_30px_80px_rgba(0,0,0,0.12)]
      "
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-cyan-400/5 pointer-events-none" />

      {/* Browser Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200 bg-zinc-50">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>

        <div className="bg-white border rounded-full px-6 py-1 text-xs text-zinc-500">
          {title}
        </div>

        <div className="w-16" />
      </div>

      {/* Image */}
      <div className="overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          whileHover={{
            scale: 1.03,
          }}
          transition={{ duration: 0.6 }}
          className="w-full object-cover"
        />
      </div>
    </motion.div>
  );
}