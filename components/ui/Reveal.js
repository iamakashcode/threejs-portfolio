"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";

/**
 * Generic scroll-reveal wrapper powered by GSAP ScrollTrigger. Fades + lifts +
 * de-blurs its contents as they enter the viewport.
 */
export default function Reveal({
  children,
  className = "",
  y = 60,
  delay = 0,
  duration = 1.1,
  start = "top 85%",
}) {
  const ref = useRef(null);

  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        y,
        opacity: 0,
        filter: "blur(12px)",
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
