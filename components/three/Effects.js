"use client";

import {
  Bloom,
  ChromaticAberration,
  EffectComposer,
  Noise,
  Vignette,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";

/**
 * Post stack: Bloom (the glow), chromatic aberration (colour-fringe distortion),
 * film grain, and a vignette to frame it all.
 *
 * NOTE: @react-three/postprocessing v3 runs JSON.stringify() over each effect's
 * props to build its memo key. Under React 19 a `ref` is delivered as a prop, so
 * attaching a ref here (or passing a live THREE object) makes that stringify hit
 * a circular structure and crash the renderer. We therefore keep these effects
 * fully declarative with plain, serialisable props only. Motion-reactive
 * distortion is handled in the crystal's vertex shader instead.
 */
export default function Effects() {
  return (
    <EffectComposer disableNormalPass multisampling={4}>
      <Bloom
        intensity={1.15}
        luminanceThreshold={0.12}
        luminanceSmoothing={0.32}
        mipmapBlur
        radius={0.85}
      />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={[0.0012, 0.0016]}
        radialModulation={false}
        modulationOffset={0}
      />
      <Noise premultiply blendFunction={BlendFunction.OVERLAY} opacity={0.045} />
      <Vignette eskil={false} offset={0.3} darkness={0.92} />
    </EffectComposer>
  );
}
