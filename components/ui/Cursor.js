"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Bespoke cursor: a precise dot + a lagging ring that swells over interactive
 * elements (anything with [data-hover]) and shows contextual labels.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState("");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 30, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 320, damping: 30, mass: 0.6 });

  useEffect(() => {
    // Skip the custom cursor on touch / coarse pointers.
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const over = (e) => {
      const el = e.target.closest?.("[data-hover]");
      if (el) {
        setHovering(true);
        setLabel(el.getAttribute("data-cursor-label") || "");
      } else {
        setHovering(false);
        setLabel("");
      }
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[120] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference"
        style={{ x, y }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[120] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 mix-blend-difference"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: hovering ? 64 : 34,
          height: hovering ? 64 : 34,
          opacity: hovering ? 1 : 0.6,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
      >
        {label ? (
          <span className="text-[9px] font-medium uppercase tracking-[0.25em] text-white">
            {label}
          </span>
        ) : null}
      </motion.div>
    </>
  );
}
