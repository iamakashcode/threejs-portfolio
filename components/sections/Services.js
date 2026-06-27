"use client";

import { useState } from "react";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import Parallax from "@/components/ui/Parallax";
import Reveal from "@/components/ui/Reveal";

const services = [
  {
    id: "01",
    title: "Creative Direction",
    desc: "Brand worlds, art direction and design systems engineered for motion-first products.",
    tags: ["Identity", "Design Systems", "Art Direction"],
  },
  {
    id: "02",
    title: "Immersive Web Design",
    desc: "Editorial, narrative-driven interfaces with choreographed scroll and transitions.",
    tags: ["UX/UI", "Prototyping", "Storytelling"],
  },
  {
    id: "03",
    title: "Real-time 3D & WebGL",
    desc: "Custom shaders, generative visuals and GPU-accelerated scenes that run at 60fps.",
    tags: ["Three.js", "Shaders", "R3F"],
  },
  {
    id: "04",
    title: "Creative Development",
    desc: "Performant front-end builds in Next.js with cinematic GSAP & motion engineering.",
    tags: ["Next.js", "GSAP", "Framer Motion"],
  },
];

export default function Services() {
  const [active, setActive] = useState(null);

  return (
    <section
      id="services"
      className="relative mx-auto w-full max-w-7xl px-6 py-40 md:px-12"
    >
      <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <Reveal>
            <span className="mb-8 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-glow-violet/80">
              <span className="h-px w-10 bg-glow-violet/50" />
              02 — Capabilities
            </span>
          </Reveal>
          <AnimatedHeading
            as="h2"
            text="What we craft"
            className="font-display text-5xl font-medium tracking-tight text-white md:text-7xl"
          />
        </div>
        <Parallax speed={0.16}>
          <Reveal y={30}>
            <p className="max-w-xs text-sm leading-relaxed text-white/45">
              A full-stack creative practice — from the first sketch to the final
              shader. Four disciplines, one obsessive standard.
            </p>
          </Reveal>
        </Parallax>
      </div>

      <div
        className="border-t border-white/10"
        onMouseLeave={() => setActive(null)}
      >
        {services.map((s) => (
          <Reveal key={s.id} y={30}>
            <div
              data-hover
              data-cursor-label="Explore"
              onMouseEnter={() => setActive(s.id)}
              className="group relative grid cursor-pointer grid-cols-12 items-center gap-4 border-b border-white/10 py-8 transition-colors duration-500 md:py-10"
            >
              {/* Sliding highlight wash */}
              <span
                className={`pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-white/[0.06] to-transparent transition-transform duration-700 ease-expo ${
                  active === s.id ? "scale-x-100" : ""
                }`}
              />

              <div className="col-span-2 font-mono text-xs text-white/40 md:text-sm">
                {s.id}
              </div>

              <h3 className="col-span-10 font-display text-3xl font-medium tracking-tight text-white transition-all duration-500 ease-expo group-hover:translate-x-4 md:col-span-5 md:text-5xl">
                {s.title}
              </h3>

              <p className="col-span-12 hidden text-sm leading-relaxed text-white/45 md:col-span-4 md:block">
                {s.desc}
              </p>

              <div className="col-span-1 hidden justify-end md:flex">
                <span className="text-2xl text-white/30 transition-all duration-500 ease-expo group-hover:translate-x-1 group-hover:text-glow-cyan">
                  ↗
                </span>
              </div>

              <div className="col-span-12 mt-4 flex flex-wrap gap-2 md:hidden">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-white/40"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
