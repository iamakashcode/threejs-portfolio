"use client";

import AnimatedHeading from "@/components/ui/AnimatedHeading";
import Reveal from "@/components/ui/Reveal";

const reasons = [
  {
    title: "Real-time 3D, not templates",
    desc: "Every scene is bespoke WebGL built for your brand — no themes, no page builders, no shortcuts.",
  },
  {
    title: "Engineered for 60fps",
    desc: "GPU-accelerated and obsessively profiled, so motion stays liquid-smooth on every device.",
  },
  {
    title: "Award-grade craft",
    desc: "Detailing benchmarked against Awwwards & FWA winners — pixels we'd be proud to submit.",
  },
  {
    title: "One team, end to end",
    desc: "Strategy, design, shaders and shipping handled by the same crew. No hand-off, no telephone.",
  },
  {
    title: "Future-proof stack",
    desc: "Next.js, React Three Fiber and modern tooling that stays fast and maintainable for years.",
  },
  {
    title: "Built to convert",
    desc: "Cinematic, yes — but every interaction is engineered around your real business goals.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      className="relative mx-auto w-full max-w-7xl px-6 py-40 md:px-12"
    >
      <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <Reveal>
            <span className="mb-8 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-glow-cyan/80">
              <span className="h-px w-10 bg-glow-cyan/50" />
              04 — Why Desire Div
            </span>
          </Reveal>
          <AnimatedHeading
            as="h2"
            text="Built different."
            className="font-display text-5xl font-medium tracking-tight text-white md:text-7xl"
          />
        </div>
        <Reveal y={30}>
          <p className="max-w-xs text-sm leading-relaxed text-white/45">
            Most agencies ship pages. We engineer experiences that make people
            stop, feel something, and remember you.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 md:grid-cols-2 lg:grid-cols-3">
        {reasons.map((r, i) => (
          <Reveal key={r.title} y={30} delay={(i % 3) * 0.06}>
            <article
              data-hover
              className="group relative h-full bg-ink-900/60 p-8 backdrop-blur-sm transition-colors duration-500 hover:bg-white/[0.04]"
            >
              {/* HUD corner accents */}
              <span className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l border-t border-white/15 transition-colors duration-500 group-hover:border-glow-cyan/70" />
              <span className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r border-white/15 transition-colors duration-500 group-hover:border-glow-cyan/70" />

              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono text-xs text-glow-cyan/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-lg text-white/20 transition-all duration-500 ease-expo group-hover:translate-x-1 group-hover:text-glow-cyan">
                  ↗
                </span>
              </div>

              <h3 className="font-display text-xl font-medium leading-snug text-white md:text-2xl">
                {r.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/45">
                {r.desc}
              </p>

              <span className="mt-7 block h-px w-full origin-left scale-x-0 bg-gradient-to-r from-glow-cyan/60 to-transparent transition-transform duration-700 ease-expo group-hover:scale-x-100" />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
