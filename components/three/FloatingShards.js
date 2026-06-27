"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { damp, pointerState } from "@/lib/store";

/**
 * The world the camera travels through. A constellation of glowing low-poly
 * shards placed along the −Z corridor so that, as the CameraRig flies deeper on
 * scroll, you pass landmark after landmark. Emissive output is caught by Bloom.
 */

const SHARDS = [
  { pos: [3.7, 1.6, 0.5], geo: "octa", scale: 0.5, color: "#39e7ff", speed: 0.3 },
  { pos: [-3.9, -1.3, -1.5], geo: "torus", scale: 0.55, color: "#8b5cff", speed: -0.25 },
  { pos: [3.0, -1.9, -4.2], geo: "icosa", scale: 0.45, color: "#ff4fd1", speed: 0.38 },
  { pos: [-3.1, 1.7, -6.4], geo: "octa", scale: 0.65, color: "#39e7ff", speed: -0.3 },
  { pos: [3.6, 0.7, -9.0], geo: "torus", scale: 0.5, color: "#8b5cff", speed: 0.34 },
  { pos: [-3.0, -1.1, -11.2], geo: "icosa", scale: 0.6, color: "#ff4fd1", speed: -0.4 },
  { pos: [2.0, 1.9, -14.0], geo: "octa", scale: 0.55, color: "#39e7ff", speed: 0.3 },
  { pos: [-1.8, -1.7, -16.4], geo: "torus", scale: 0.5, color: "#8b5cff", speed: -0.3 },
  // --- Deeper field so the lower sections stay dense + futuristic ---
  { pos: [3.4, -1.4, -10.5], geo: "icosa", scale: 0.5, color: "#39e7ff", speed: 0.26 },
  { pos: [-3.6, 1.3, -13.0], geo: "octa", scale: 0.6, color: "#ff4fd1", speed: -0.32 },
  { pos: [2.8, 2.1, -17.5], geo: "torus", scale: 0.55, color: "#8b5cff", speed: 0.3 },
  { pos: [-2.6, -1.9, -18.6], geo: "icosa", scale: 0.5, color: "#39e7ff", speed: -0.28 },
  { pos: [1.2, -2.2, -20.0], geo: "octa", scale: 0.45, color: "#ff4fd1", speed: 0.34 },
  { pos: [-1.4, 2.3, -20.8], geo: "torus", scale: 0.5, color: "#39e7ff", speed: -0.3 },
];

function Shard({ data }) {
  const ref = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (ref.current) {
      ref.current.rotation.x += dt * data.speed;
      ref.current.rotation.y += dt * data.speed * 0.7;
    }
  });

  return (
    <group ref={ref} position={data.pos} scale={data.scale}>
      <mesh>
        {data.geo === "octa" && <octahedronGeometry args={[1, 0]} />}
        {data.geo === "torus" && <torusGeometry args={[0.8, 0.28, 16, 60]} />}
        {data.geo === "icosa" && <icosahedronGeometry args={[1, 0]} />}
        <meshStandardMaterial
          color="#0a0e1a"
          emissive={data.color}
          emissiveIntensity={1.7}
          metalness={0.45}
          roughness={0.25}
        />
      </mesh>
      {/* Cyber wire halo */}
      <mesh scale={1.18}>
        {data.geo === "octa" && <octahedronGeometry args={[1, 0]} />}
        {data.geo === "torus" && <torusGeometry args={[0.8, 0.28, 12, 32]} />}
        {data.geo === "icosa" && <icosahedronGeometry args={[1, 0]} />}
        <meshBasicMaterial color={data.color} wireframe transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

export default function FloatingShards() {
  const group = useRef();

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (group.current) {
      // Whole field parallax-leans toward the pointer for added depth.
      group.current.position.x = damp(group.current.position.x, pointerState.sx * 0.5, 2, dt);
      group.current.position.y = damp(group.current.position.y, pointerState.sy * 0.4, 2, dt);
    }
  });

  return (
    <group ref={group}>
      {SHARDS.map((s, i) => (
        <Shard key={i} data={s} />
      ))}
    </group>
  );
}
