"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { damp, pointerState, scrollState } from "@/lib/store";

const COUNT = 2600;

const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uSize;
uniform float uPixelRatio;
attribute float aScale;
attribute vec3 aColor;
varying vec3 vColor;

void main() {
  vColor = aColor;
  vec3 pos = position;

  // Gentle orbital drift so the starfield feels alive.
  float a = uTime * 0.04 + position.x * 0.2;
  pos.x += sin(a) * 0.12;
  pos.y += cos(uTime * 0.05 + position.z * 0.2) * 0.12;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  gl_PointSize = uSize * aScale * uPixelRatio * (1.0 / -mvPosition.z);
}
`;

const fragmentShader = /* glsl */ `
varying vec3 vColor;
void main() {
  // Soft circular sprite with a glowing falloff.
  float d = length(gl_PointCoord - vec2(0.5));
  float alpha = smoothstep(0.5, 0.0, d);
  alpha *= alpha;
  gl_FragColor = vec4(vColor, alpha);
}
`;

export default function Particles() {
  const pointsRef = useRef();
  const matRef = useRef();

  const { positions, scales, colors } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const scales = new Float32Array(COUNT);
    const colors = new Float32Array(COUNT * 3);

    const palette = [
      new THREE.Color("#39e7ff"),
      new THREE.Color("#8b5cff"),
      new THREE.Color("#ff4fd1"),
      new THREE.Color("#cfe6ff"),
    ];

    for (let i = 0; i < COUNT; i++) {
      // Distribute in a deep spherical shell around the core.
      const r = 5 + Math.random() * 16;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = r * Math.cos(phi);

      scales[i] = 0.4 + Math.random() * 2.2;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    return { positions, scales, colors };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 26 },
      uPixelRatio: {
        value:
          typeof window !== "undefined"
            ? Math.min(window.devicePixelRatio, 2)
            : 1,
      },
    }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    uniforms.uTime.value = state.clock.elapsedTime;

    if (pointsRef.current) {
      // Whole field rotates slowly + parallax-leans toward the pointer.
      pointsRef.current.rotation.y += dt * 0.015;
      pointsRef.current.rotation.x = damp(
        pointsRef.current.rotation.x,
        pointerState.ny * 0.12 - scrollState.progress * 0.4,
        2,
        dt
      );
      pointsRef.current.position.x = damp(
        pointsRef.current.position.x,
        pointerState.nx * 0.6,
        2,
        dt
      );
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
