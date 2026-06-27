"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

/**
 * A glowing concentric-ring gateway sitting at the deep end of the journey. The
 * camera flies toward it through the final sections, framing the core inside it
 * for a cinematic finale. Thin, un-tonemapped rings read as pure light → Bloom.
 */
const RINGS = [
  { r: 2.4, color: "#39e7ff", speed: 0.18 },
  { r: 3.1, color: "#8b5cff", speed: -0.13 },
  { r: 3.9, color: "#ff4fd1", speed: 0.1 },
  { r: 4.8, color: "#39e7ff", speed: -0.07 },
];

export default function Portal() {
  const group = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (group.current) {
      group.current.children.forEach((child, i) => {
        child.rotation.z += dt * RINGS[i].speed;
      });
    }
  });

  return (
    <group ref={group} position={[0, 0, -22]}>
      {RINGS.map((ring, i) => (
        <mesh key={i}>
          <torusGeometry args={[ring.r, 0.025, 16, 140]} />
          <meshBasicMaterial color={ring.color} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}
