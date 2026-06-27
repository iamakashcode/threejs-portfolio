"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Synthwave grid floor. A single large quad with a fragment-shader grid that
 * stays bright around the camera and fades into the dark with distance — giving
 * the lower half of the journey a futuristic, cyberpunk depth cue. Additive +
 * derivative-free (uses smoothstep on fract) so it's robust everywhere.
 */
const vertexShader = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec3 vWorld;

  float gridLine(vec2 p, float width) {
    vec2 f = abs(fract(p - 0.5) - 0.5);
    float l = min(f.x, f.y);
    return smoothstep(width, 0.0, l);
  }

  void main() {
    vec2 coord = vWorld.xz * 0.5;
    float fine = gridLine(coord, 0.03);
    float coarse = gridLine(coord * 0.2, 0.012) * 1.5;
    float g = max(fine, coarse);

    // Bright near the camera, dissolving into the distance.
    float dist = length(vWorld.xz - cameraPosition.xz);
    float fade = smoothstep(46.0, 4.0, dist);

    // A pulse travelling along the corridor.
    float pulse = 0.65 + 0.35 * sin(uTime * 0.6 - vWorld.z * 0.12);

    vec3 col = mix(uColorA, uColorB, smoothstep(-20.0, 4.0, vWorld.z));
    float alpha = g * fade;
    gl_FragColor = vec4(col * pulse, alpha * 0.55);
  }
`;

export default function GridFloor() {
  const matRef = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#8b5cff") },
      uColorB: { value: new THREE.Color("#39e7ff") },
    }),
    []
  );

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, -8]}>
      <planeGeometry args={[220, 220, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}
