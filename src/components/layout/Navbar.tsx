import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-7xl px-6"
    >
      <div
        className={`
          h-20
          rounded-full
          flex
          items-center
          justify-between
          px-8
          transition-all
          duration-500
          ${
            scrolled
              ? "bg-white/80 backdrop-blur-2xl border border-zinc-200 shadow-xl"
              : "bg-white/60 backdrop-blur-xl border border-white/30"
          }
        `}
      >
        {/* Logo */}
        <a
          href="#hero"
          className="text-3xl font-black tracking-tight select-none"
        >
          Ashish<span className="text-violet-600">.</span>
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="
                relative
                text-[15px]
                font-medium
                text-zinc-600
                hover:text-black
                transition-all
                duration-300
                group
              "
            >
              {item.label}

              <span
                className="
                  absolute
                  left-0
                  -bottom-1
                  h-[2px]
                  w-0
                  bg-violet-600
                  transition-all
                  duration-300
                  group-hover:w-full
                "
              />
            </a>
          ))}
        </nav>

        {/* Resume Button */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="
            hidden
            md:flex
            items-center
            gap-2
            px-6
            py-3
            rounded-full
            bg-black
            text-white
            text-sm
            font-medium
            hover:scale-105
            hover:shadow-2xl
            transition-all
            duration-300
          "
        >
          Resume
          <ArrowUpRight size={16} />
        </a>
      </div>
    </motion.header>
  );
}