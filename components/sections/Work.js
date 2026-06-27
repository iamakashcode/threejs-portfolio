"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import Parallax from "@/components/ui/Parallax";
import Reveal from "@/components/ui/Reveal";

const projects = [
  {
    title: "Aether OS",
    category: "Brand · WebGL",
    year: "2025",
    gradient: "from-[#0b3a5a] via-[#0a1530] to-[#1a0b3a]",
  },
  {
    title: "Nyx Mobility",
    category: "Product · Motion",
    year: "2025",
    gradient: "from-[#3a0b46] via-[#0a1530] to-[#0b3a4a]",
  },
  {
    title: "Helios Finance",
    category: "Web · 3D",
    year: "2024",
    gradient: "from-[#1a3a0b] via-[#0a1530] to-[#0b2a5a]",
  },
  {
    title: "Vortex Audio",
    category: "Identity · Dev",
    year: "2024",
    gradient: "from-[#5a0b2a] via-[#0a1530] to-[#2a0b5a]",
  },
];

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 18 });
  const sry = useSpring(ry, { stiffness: 150, damping: 18 });
  const tx = useTransform(sry, [-0.5, 0.5], ["-12px", "12px"]);
  const ty = useTransform(srx, [-0.5, 0.5], ["12px", "-12px"]);

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px);
    rx.set(py);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <Reveal y={60} delay={(index % 2) * 0.08}>
      <motion.article
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        data-hover
        data-cursor-label="View"
        style={{
          rotateX: useTransform(srx, [-0.5, 0.5], [8, -8]),
          rotateY: useTransform(sry, [-0.5, 0.5], [-10, 10]),
          transformPerspective: 1000,
        }}
        className={`group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${project.gradient}`}
      >
        {/* Sheen */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_55%)] opacity-60 transition-opacity duration-700 group-hover:opacity-100" />
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40" />

        <motion.div
          style={{ x: tx, y: ty }}
          className="relative flex h-full flex-col justify-between p-7 md:p-9"
        >
          <div className="flex items-start justify-between">
            <span className="rounded-full border border-white/20 bg-black/20 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/70 backdrop-blur-sm">
              {project.category}
            </span>
            <span className="font-mono text-xs text-white/60">
              {project.year}
            </span>
          </div>

          <div>
            <h3 className="font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
              {project.title}
            </h3>
            <div className="mt-3 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/60 opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100">
              View case study <span className="text-glow-cyan">↗</span>
            </div>
          </div>
        </motion.div>
      </motion.article>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section
      id="work"
      className="relative mx-auto w-full max-w-7xl px-6 py-40 md:px-12"
    >
      <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <Reveal>
            <span className="mb-8 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-glow-magenta/80">
              <span className="h-px w-10 bg-glow-magenta/50" />
              03 — Selected Work
            </span>
          </Reveal>
          <AnimatedHeading
            as="h2"
            text="Recent transmissions"
            className="font-display text-5xl font-medium tracking-tight text-white md:text-7xl"
          />
        </div>
        <Parallax speed={0.16}>
          <Reveal y={30}>
            <p className="max-w-xs text-sm leading-relaxed text-white/45">
              A glimpse into worlds we've engineered for forward-thinking brands.
            </p>
          </Reveal>
        </Parallax>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
