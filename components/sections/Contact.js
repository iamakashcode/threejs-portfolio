"use client";

import AnimatedHeading from "@/components/ui/AnimatedHeading";
import Marquee from "@/components/ui/Marquee";
import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";

const socials = ["Instagram", "Twitter / X", "LinkedIn", "Dribbble"];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative flex min-h-[100svh] w-full flex-col justify-between pt-32"
    >
      <Marquee
        items={["Let's Talk", "New Projects", "Collaborations", "Say Hello"]}
        className="border-y border-white/5 py-6"
      />

      <div className="mx-auto w-full max-w-7xl px-6 py-24 text-center md:px-12">
        <Reveal>
          <span className="mb-10 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-glow-cyan/80">
            <span className="h-px w-10 bg-glow-cyan/50" />
            06 — Contact
          </span>
        </Reveal>

        <AnimatedHeading
          as="h2"
          text="Let's build something legendary."
          className="mx-auto max-w-5xl font-display text-5xl font-semibold leading-[0.95] tracking-tight text-white md:text-8xl"
        />

        <Reveal y={40} delay={0.1}>
          <div className="mt-14 flex flex-col items-center gap-6">
            <MagneticButton
              as="a"
              href="mailto:hello@desirediv.com"
              data-cursor-label="Email"
              strength={0.5}
              className="group relative inline-flex items-center gap-4 rounded-full border border-white/20 bg-white/5 px-9 py-5 text-lg text-white backdrop-blur-md transition-colors hover:border-glow-cyan/60 md:text-xl"
            >
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-glow-cyan shadow-[0_0_12px_#39e7ff]" />
              hello@desirediv.com
              <span className="transition-transform duration-500 ease-expo group-hover:translate-x-1">
                →
              </span>
            </MagneticButton>

            <p className="text-sm text-white/40">
              Or book a call — we reply within 24 hours.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Footer */}
      <footer className="mx-auto w-full max-w-7xl px-6 pb-10 md:px-12">
        <div className="flex flex-col gap-8 border-t border-white/10 pt-10 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <span className="font-display text-2xl font-semibold tracking-[0.18em] text-white">
              Desire Div<span className="text-glow-cyan">.</span>
            </span>
            <a
              href="https://maps.app.goo.gl/19y8nSt9xy6c77iu6"
              target="_blank"
              rel="noopener noreferrer"
              data-hover
              className="text-[11px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-white"
            >
              Gurgaon, India ↗
            </a>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {socials.map((s) => (
              <a
                key={s}
                href="#"
                data-hover
                className="group relative text-xs uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
              >
                {s}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-glow-cyan transition-all duration-500 ease-expo group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="text-[11px] uppercase tracking-[0.2em] text-white/30">
            © {new Date().getFullYear()} Desire Div — All rights reserved
          </div>
        </div>
      </footer>
    </section>
  );
}
