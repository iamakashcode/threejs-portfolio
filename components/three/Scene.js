"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import CameraRig from "./CameraRig";
import Crystal from "./Crystal";
import Effects from "./Effects";
import FloatingShards from "./FloatingShards";
import GridFloor from "./GridFloor";
import Lights from "./Lights";
import Particles from "./Particles";
import Portal from "./Portal";

/**
 * The persistent WebGL stage. Fixed behind all DOM content; never unmounts, so
 * the camera can travel continuously as the page scrolls over it.
 */
export default function Scene() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 h-[100svh] w-full">
      <Canvas
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        camera={{ position: [0, 0, 6.2], fov: 42, near: 0.1, far: 100 }}
        dpr={[1, 1.75]}
        onCreated={({ gl }) => {
          gl.setClearColor("#04050a", 1);
        }}
      >
        <fog attach="fog" args={["#04050a", 10, 32]} />

        <Suspense fallback={null}>
          {/* CameraRig first so the follow-cam core reads the fresh camera. */}
          <CameraRig />
          <Lights />
          <Crystal />
          <FloatingShards />
          <GridFloor />
          <Portal />
          <Particles />
          <Effects />
        </Suspense>
      </Canvas>
    </div>
  );
}
