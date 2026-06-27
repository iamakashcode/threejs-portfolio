"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { scrollState } from "@/lib/store";

/**
 * Dynamic lighting: two coloured point lights orbit the core on offset paths
 * and shift hue across the journey, so the scene's mood evolves as you scroll.
 */
export default function Lights() {
  const a = useRef();
  const b = useRef();
  const key = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = scrollState.progress;

    if (a.current) {
      a.current.position.set(
        Math.sin(t * 0.6) * 4,
        Math.cos(t * 0.45) * 3,
        Math.cos(t * 0.6) * 4
      );
      a.current.intensity = 60 + Math.sin(t * 1.2) * 20;
    }
    if (b.current) {
      b.current.position.set(
        Math.cos(t * 0.5) * -4.5,
        Math.sin(t * 0.7) * 3,
        Math.sin(t * 0.5) * -4
      );
      b.current.intensity = 50 + Math.cos(t) * 20;
    }
    if (key.current) {
      // Key light cools → warms across the scroll.
      key.current.position.set(3, 4 - p * 2, 5);
    }
  });

  return (
    <>
      <ambientLight intensity={0.25} color="#223" />
      <pointLight ref={a} color="#39e7ff" intensity={60} distance={30} />
      <pointLight ref={b} color="#8b5cff" intensity={50} distance={30} />
      <directionalLight ref={key} color="#ff7ad9" intensity={1.2} />
    </>
  );
}
