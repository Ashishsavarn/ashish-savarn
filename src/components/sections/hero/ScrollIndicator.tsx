import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function ScrollIndicator() {
  return (
    <motion.div
      animate={{
        y: [0, 10, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 2,
      }}
      className="absolute bottom-4 left-1/2 -translate-x-1/2 text-neutral-500"
    >
      <ChevronDown size={30} />
    </motion.div>
  );
}