"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { damp, pointerState, scrollState } from "@/lib/store";

/**
 * Cinematic camera journey. Scroll progress (0 → 1) drives the camera along a
 * smooth Catmull-Rom spline that travels FORWARD through the scene — one
 * "station" per section — arcing past the core and the floating shards so the
 * whole page reads as one continuous flight. Pointer parallax + critical
 * damping are layered on top so motion never snaps between sections.
 */
export default function CameraRig() {
  const { camera } = useThree();

  const smoothPos = useRef(new THREE.Vector3(0, 0, 6.2));
  const smoothLook = useRef(new THREE.Vector3(0, 0, 0));
  const _pos = useRef(new THREE.Vector3(0, 0, 6.2));
  const _look = useRef(new THREE.Vector3(0, 0, 0));

  // One waypoint per section. Z marches negative → we fly deeper as we scroll,
  // weaving through the shard field and finishing facing the portal.
  const path = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(0, 0, 6.2), // Hero
          new THREE.Vector3(-2.6, 0.5, 3.2), // About / Manifesto
          new THREE.Vector3(2.8, -0.5, -0.2), // Services
          new THREE.Vector3(-2.4, 1.0, -4.0), // Work
          new THREE.Vector3(2.6, 0.5, -8.0), // Why Desire Div
          new THREE.Vector3(-2.2, -0.3, -12.0), // Inside the studio
          new THREE.Vector3(1.4, 0.7, -15.5), // transition
          new THREE.Vector3(0, 0.1, -18.5), // Contact — facing the portal
        ],
        false,
        "catmullrom",
        0.5
      ),
    []
  );

  // Where the camera looks at each station — always gazing further ahead.
  const lookPath = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(0, 0, -2),
          new THREE.Vector3(0, -0.3, -5),
          new THREE.Vector3(0, 0.3, -8),
          new THREE.Vector3(0, 0, -11),
          new THREE.Vector3(0, 0.2, -14),
          new THREE.Vector3(0, 0, -18),
          new THREE.Vector3(0, 0, -23), // gaze into the portal
        ],
        false,
        "catmullrom",
        0.5
      ),
    []
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = THREE.MathUtils.clamp(scrollState.progress, 0, 1);

    // Sample the journey at the current scroll position (no per-frame allocs).
    path.getPoint(p, _pos.current);
    lookPath.getPoint(p, _look.current);

    // Pointer parallax (smoothed in the store-adjacent values).
    pointerState.sx = damp(pointerState.sx, pointerState.nx, 3, dt);
    pointerState.sy = damp(pointerState.sy, pointerState.ny, 3, dt);

    _pos.current.x += pointerState.sx * 0.8;
    _pos.current.y += pointerState.sy * 0.6;

    smoothPos.current.x = damp(smoothPos.current.x, _pos.current.x, 3.2, dt);
    smoothPos.current.y = damp(smoothPos.current.y, _pos.current.y, 3.2, dt);
    smoothPos.current.z = damp(smoothPos.current.z, _pos.current.z, 3.2, dt);
    camera.position.copy(smoothPos.current);

    _look.current.x += pointerState.sx * 0.25;
    _look.current.y += pointerState.sy * 0.2;

    smoothLook.current.x = damp(smoothLook.current.x, _look.current.x, 3, dt);
    smoothLook.current.y = damp(smoothLook.current.y, _look.current.y, 3, dt);
    smoothLook.current.z = damp(smoothLook.current.z, _look.current.z, 3, dt);
    camera.lookAt(smoothLook.current);
  });

  return null;
}
