"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pointerState, scrollState } from "@/lib/store";

/**
 * Wires Lenis inertia scrolling into a single rAF loop shared with GSAP, and
 * keeps ScrollTrigger perfectly in sync. Also publishes scroll + pointer data
 * into the global store the WebGL scene samples each frame.
 */
export default function SmoothScrollProvider({ children }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
      lerp: 0.085,
    });

    // Expose for nav anchor scrolling.
    window.__lenis = lenis;

    lenis.on("scroll", (e) => {
      scrollState.scroll = e.scroll;
      scrollState.progress = e.progress || 0;
      scrollState.velocity = e.velocity || 0;
      ScrollTrigger.update();
    });

    // Drive Lenis from GSAP's ticker so every animation shares one clock.
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    // Pointer → store (normalised device coords).
    const onPointerMove = (e) => {
      pointerState.x = e.clientX;
      pointerState.y = e.clientY;
      pointerState.nx = (e.clientX / window.innerWidth) * 2 - 1;
      pointerState.ny = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      gsap.ticker.remove(raf);
      window.removeEventListener("pointermove", onPointerMove);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return children;
}
