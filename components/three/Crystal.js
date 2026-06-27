"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { clamp, damp, pointerState, scrollState } from "@/lib/store";
import {
  crystalFragmentShader,
  crystalVertexShader,
} from "./shaders/crystalShader";

const WORLD_UP = new THREE.Vector3(0, 1, 0);

export default function Crystal() {
  const { camera } = useThree();
  const meshRef = useRef();
  const matRef = useRef();
  const innerRef = useRef();

  // Scratch vectors so the follow-cam maths never allocates per frame.
  const vecs = useRef({
    forward: new THREE.Vector3(),
    right: new THREE.Vector3(),
    up: new THREE.Vector3(),
    desired: new THREE.Vector3(0, 0, 0),
  });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDistortion: { value: 0.32 },
      uFrequency: { value: 1.1 },
      uPointer: { value: 0 },
      uFresnelPower: { value: 2.4 },
      uGlow: { value: 1.5 },
      uColorA: { value: new THREE.Color("#1b2c5a") },
      uColorB: { value: new THREE.Color("#8b5cff") },
      uColorC: { value: new THREE.Color("#39e7ff") },
    }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const { progress, velocity } = scrollState;

    uniforms.uTime.value = t;

    // Velocity → momentary surge of distortion + pointer energy.
    const speed = Math.min(Math.abs(velocity) * 0.02, 1.0);
    uniforms.uPointer.value = damp(uniforms.uPointer.value, speed, 6, dt);
    uniforms.uDistortion.value = damp(
      uniforms.uDistortion.value,
      0.3 + speed * 0.25 + Math.sin(t * 0.5) * 0.04,
      4,
      dt
    );

    if (meshRef.current) {
      // Slow autonomous tumble + lean toward the pointer.
      meshRef.current.rotation.y += dt * 0.12;
      meshRef.current.rotation.x = damp(
        meshRef.current.rotation.x,
        pointerState.ny * 0.35,
        4,
        dt
      );
      meshRef.current.rotation.z = damp(
        meshRef.current.rotation.z,
        -pointerState.nx * 0.25,
        4,
        dt
      );

      // --- Persistent core: the crystal travels WITH the camera so it stays in
      // frame for the entire scroll. It sits a fixed distance ahead (so its size
      // matches the original hero look) and arcs gently off-centre through the
      // mid-journey before returning to centre for the portal finale. ---
      const v = vecs.current;
      camera.getWorldDirection(v.forward);
      v.right.crossVectors(v.forward, WORLD_UP).normalize();
      v.up.crossVectors(v.right, v.forward).normalize();

      const p = clamp(progress, 0, 1);
      const arc = Math.sin(p * Math.PI); // 0 → 1 → 0 across the page

      v.desired
        .copy(camera.position)
        .addScaledVector(v.forward, 6.2)
        .addScaledVector(v.right, arc * 1.6)
        .addScaledVector(v.up, arc * 0.5 + 0.15);

      meshRef.current.position.lerp(v.desired, 1 - Math.exp(-9 * dt));

      // Breathe.
      const scale = 1 + Math.sin(t * 0.8) * 0.02;
      meshRef.current.scale.setScalar(scale);
    }

    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.25;
      innerRef.current.rotation.x += dt * 0.1;
    }
  });

  return (
    <group ref={meshRef}>
      <mesh>
        <icosahedronGeometry args={[1.45, 48]} />
        <shaderMaterial
          ref={matRef}
          uniforms={uniforms}
          vertexShader={crystalVertexShader}
          fragmentShader={crystalFragmentShader}
        />
      </mesh>

      {/* Wireframe inner shell — adds depth + a techy cyber lattice. */}
      <mesh ref={innerRef} scale={0.62}>
        <icosahedronGeometry args={[1.45, 2]} />
        <meshBasicMaterial
          color="#39e7ff"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>
    </group>
  );
}
