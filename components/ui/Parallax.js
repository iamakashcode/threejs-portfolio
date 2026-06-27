"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";

/**
 * Scroll-scrubbed vertical parallax. Drifts its contents as the page scrolls so
 * neighbouring sections move at different speeds — making the hand-off between
 * sections feel connected to the camera flight rather than abrupt.
 *
 * Transform-only, so wrapping an existing block never changes its layout. Don't
 * wrap a node that a <Reveal>/<AnimatedHeading> already animates (both write the
 * same transform) — wrap a parent or sibling instead.
 */
export default function Parallax({
  children,
  className = "",
  speed = 0.12,
  as = "div",
}) {
  const ref = useRef(null);
  const Tag = as;

  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { yPercent: speed * 50 },
        {
          yPercent: -speed * 50,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [speed]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
