"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const lineMask = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
  },
};

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero({ ready }) {
  return (
    <section
      id="hero"
      className="relative flex h-[100svh] w-full flex-col justify-between px-6 pb-10 pt-32 md:px-12"
    >
      {/* Top meta row */}
      <motion.div
        variants={fade}
        initial="hidden"
        animate={ready ? "show" : "hidden"}
        className="flex items-center justify-between text-[10px] uppercase tracking-[0.4em] text-white/40"
      >
        <span>Digital Design Studio</span>
        <span className="hidden md:block">Gurgaon, India — EST. 2025</span>
        <a
          href="https://maps.app.goo.gl/19y8nSt9xy6c77iu6"
          target="_blank"
          rel="noopener noreferrer"
          data-hover
          className="transition-colors hover:text-white"
        >
          28.47°N / 76.96°E
        </a>
      </motion.div>

      {/* Center stage — the crystal lives behind this in WebGL */}
      <motion.div
        variants={container}
        initial="hidden"
        animate={ready ? "show" : "hidden"}
        className="flex flex-col items-center text-center"
      >
        <motion.span
          variants={fade}
          className="mb-6 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[10px] uppercase tracking-[0.35em] text-white/70 backdrop-blur-md"
        >
          Cinematic Web Experiences
        </motion.span>

        <h1 className="font-display text-[18vw] font-semibold leading-[0.82] tracking-tight text-white mix-blend-difference md:text-[13vw]">
          <span className="block overflow-hidden">
            <motion.span variants={lineMask} className="block">
              Desire
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span variants={lineMask} className="block">
              Div
            </motion.span>
          </span>
        </h1>

        <motion.p
          variants={fade}
          className="mt-8 max-w-xl text-balance text-sm leading-relaxed text-white/60 md:text-base"
        >
          We engineer immersive, award-grade digital worlds — where brand,
          motion and real-time 3D collide into experiences people feel.
        </motion.p>
      </motion.div>

      {/* Bottom row + scroll cue */}
      <motion.div
        variants={fade}
        initial="hidden"
        animate={ready ? "show" : "hidden"}
        className="flex items-end justify-between"
      >
        <div className="max-w-[180px] text-[11px] leading-relaxed text-white/40">
          Design &middot; Creative Development &middot; WebGL
        </div>

        <div className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/50">
          <span>Scroll</span>
          <span className="relative flex h-12 w-px overflow-hidden bg-white/15">
            <span className="absolute inset-0 animate-[scrollcue_2s_ease-in-out_infinite] bg-glow-cyan" />
          </span>
        </div>

        <div className="hidden max-w-[180px] text-right text-[11px] leading-relaxed text-white/40 md:block">
          Building the next era of the web, one frame at a time.
        </div>
      </motion.div>
    </section>
  );
}
