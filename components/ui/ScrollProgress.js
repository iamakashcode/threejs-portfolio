"use client";

import { motion, useScroll, useSpring } from "framer-motion";

// Thin neon progress rail across the very top of the viewport.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  return (
    <motion.div
      className="fixed left-0 top-0 z-[110] h-[2px] w-full origin-left bg-gradient-to-r from-glow-cyan via-glow-violet to-glow-magenta"
      style={{ scaleX }}
    />
  );
}
