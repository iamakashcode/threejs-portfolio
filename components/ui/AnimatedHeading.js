"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";

/**
 * Word-by-word headline reveal. Each word sits in an overflow-hidden mask and
 * rises into place on a scroll-triggered stagger — the classic editorial intro.
 */
export default function AnimatedHeading({
  text,
  as = "h2",
  className = "",
  wordClassName = "",
  start = "top 80%",
  stagger = 0.08,
  delay = 0,
}) {
  const ref = useRef(null);
  const Tag = as;
  const words = text.split(" ");

  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelectorAll(".word-inner"), {
        yPercent: 120,
        opacity: 0,
        duration: 1,
        delay,
        ease: "power4.out",
        stagger,
        scrollTrigger: { trigger: ref.current, start },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          className={`inline-block overflow-hidden align-bottom ${wordClassName}`}
        >
          <span className="word-inner inline-block">
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
