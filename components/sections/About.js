"use client";

import AnimatedHeading from "@/components/ui/AnimatedHeading";
import Parallax from "@/components/ui/Parallax";
import Reveal from "@/components/ui/Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="relative mx-auto w-full max-w-7xl px-6 py-40 md:px-12"
    >
      <Reveal>
        <span className="mb-10 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-glow-cyan/80">
          <span className="h-px w-10 bg-glow-cyan/50" />
          01 — Manifesto
        </span>
      </Reveal>

      <AnimatedHeading
        as="h2"
        text="We don't build websites. We compose digital experiences that move."
        className="max-w-5xl font-display text-4xl font-medium leading-[1.05] tracking-tight text-white md:text-6xl"
      />

      <div className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-7" y={40}>
          <p className="text-lg leading-relaxed text-white/55 md:text-xl">
            Desire Div is a design and technology studio working at the intersection
            of art direction and real-time graphics. We craft cinematic
            interfaces where every scroll, hover and transition is choreographed
            with intent — fusing the precision of Apple with the energy of a
            cyberpunk skyline.
          </p>
        </Reveal>

        <Parallax
          as="div"
          speed={0.18}
          className="grid grid-cols-2 gap-8 md:col-span-5"
        >
          {[
            { n: "120+", l: "Shipped experiences" },
            { n: "18", l: "Awards & honours" },
            { n: "40ms", l: "Avg. interaction latency" },
            { n: "∞", l: "Pixels obsessed over" },
          ].map((s, i) => (
            <Reveal key={s.l} y={30} delay={i * 0.05}>
              <div className="border-t border-white/10 pt-5">
                <div className="font-display text-4xl font-semibold text-white md:text-5xl">
                  {s.n}
                </div>
                <div className="mt-2 text-xs uppercase tracking-[0.2em] text-white/40">
                  {s.l}
                </div>
              </div>
            </Reveal>
          ))}
        </Parallax>
      </div>
    </section>
  );
}
