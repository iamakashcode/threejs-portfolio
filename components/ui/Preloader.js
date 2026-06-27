"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Cinematic boot sequence. Counts to 100 with eased progress, then the panels
 * split away to reveal the experience. Calls onComplete so the hero can begin.
 */
export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const duration = 2200;

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      // easeOutExpo for a confident, decelerating count.
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setCount(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink-900"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <span className="mb-6 text-[10px] uppercase tracking-[0.5em] text-white/40">
              Desire Div
            </span>
            <div className="font-display text-[18vw] font-semibold leading-none text-white md:text-[10vw]">
              {String(count).padStart(3, "0")}
            </div>
            <span className="mt-6 text-[10px] uppercase tracking-[0.5em] text-white/40">
              Initialising experience
            </span>
          </motion.div>

          {/* Progress line */}
          <div className="absolute bottom-0 left-0 h-px w-full bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-glow-cyan via-glow-violet to-glow-magenta"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: count / 100 }}
              style={{ transformOrigin: "left" }}
              transition={{ ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
