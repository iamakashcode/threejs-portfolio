"use client";

import AnimatedHeading from "@/components/ui/AnimatedHeading";
import Marquee from "@/components/ui/Marquee";
import Parallax from "@/components/ui/Parallax";
import Reveal from "@/components/ui/Reveal";

const steps = [
  {
    k: "Discover",
    d: "We dig into your brand, audience and goals — then map the story the experience needs to tell.",
  },
  {
    k: "Design",
    d: "Art direction, motion language and 3D concepting. We prototype the feel before a line of code.",
  },
  {
    k: "Develop",
    d: "Custom shaders, R3F scenes and a Next.js build — assembled, profiled and tuned to 60fps.",
  },
  {
    k: "Deliver",
    d: "We ship, measure and iterate. Launch is the start of the relationship, not the end.",
  },
];

const stack = ["Next.js", "Three.js", "React Three Fiber", "GSAP", "WebGL", "GLSL", "Framer Motion", "Lenis"];

export default function AboutUs() {
  return (
    <section
      id="studio"
      className="relative w-full py-40"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
          {/* Left — who we are */}
          <div className="md:col-span-6">
            <Reveal>
              <span className="mb-8 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-glow-violet/80">
                <span className="h-px w-10 bg-glow-violet/50" />
                05 — Inside the studio
              </span>
            </Reveal>
            <AnimatedHeading
              as="h2"
              text="A small studio with an outsized obsession."
              className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-white md:text-5xl"
            />
            <Reveal y={40}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-white/55 md:text-lg">
                Desire Div is a design &amp; technology studio based in Gurgaon,
                India. We&apos;re a tight crew of designers and creative engineers
                who treat the browser as a canvas — pairing meticulous art
                direction with real-time graphics to build digital worlds that
                feel alive.
              </p>
            </Reveal>

            <Parallax speed={0.14}>
              <div className="mt-10 flex flex-wrap gap-3">
                {stack.slice(0, 6).map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[11px] uppercase tracking-[0.15em] text-white/50"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Parallax>
          </div>

          {/* Right — process timeline */}
          <div className="md:col-span-6">
            <div className="relative">
              {/* vertical glowing connector */}
              <span className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-glow-cyan/60 via-glow-violet/40 to-transparent md:left-[19px]" />

              <div className="flex flex-col gap-10">
                {steps.map((s, i) => (
                  <Reveal key={s.k} y={30} delay={i * 0.05}>
                    <div className="group relative flex gap-6">
                      <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-ink-900 font-mono text-[11px] text-glow-cyan transition-all duration-500 group-hover:border-glow-cyan/70 group-hover:shadow-[0_0_18px_-4px_#39e7ff] md:h-10 md:w-10">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <div className="pt-1">
                        <h3 className="font-display text-2xl font-medium text-white md:text-3xl">
                          {s.k}
                        </h3>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-white/45">
                          {s.d}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tech marquee band */}
      <div className="mt-28">
        <Marquee items={stack} className="border-y border-white/5 py-6" />
      </div>
    </section>
  );
}
