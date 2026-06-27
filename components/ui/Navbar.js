"use client";

import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";

const links = [
  { label: "Manifesto", target: "#about" },
  { label: "Capabilities", target: "#services" },
  { label: "Work", target: "#work" },
  { label: "Why Us", target: "#why" },
  { label: "Studio", target: "#studio" },
  { label: "Contact", target: "#contact" },
];

const scrollTo = (target) => {
  if (typeof window !== "undefined" && window.__lenis) {
    window.__lenis.scrollTo(target, { offset: 0, duration: 1.4 });
  } else if (typeof document !== "undefined") {
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  }
};

export default function Navbar({ ready }) {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-6 py-6 md:px-12"
    >
      <button
        onClick={() => scrollTo("#hero")}
        data-hover
        className="font-display text-lg font-semibold tracking-[0.18em] text-white"
      >
        Desire Div<span className="text-glow-cyan">.</span>
      </button>

      <nav className="hidden items-center gap-7 lg:flex">
        {links.map((l) => (
          <button
            key={l.target}
            onClick={() => scrollTo(l.target)}
            data-hover
            className="group relative text-xs uppercase tracking-[0.25em] text-white/60 transition-colors hover:text-white"
          >
            {l.label}
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-glow-cyan transition-all duration-500 ease-expo group-hover:w-full" />
          </button>
        ))}
      </nav>

      <MagneticButton
        onClick={() => scrollTo("#contact")}
        data-cursor-label="Say hi"
        className="rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-white backdrop-blur-md transition-colors hover:border-glow-cyan/60 hover:text-glow-cyan"
      >
        Start a project
      </MagneticButton>
    </motion.header>
  );
}
