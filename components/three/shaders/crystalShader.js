import { simplexNoise } from "./noise.glsl.js";

/**
 * The hero "core": an icosahedron displaced by layered simplex noise (the
 * distortion effect) and shaded with a fresnel rim + iridescent gradient.
 * High emissive output on the rim is what the Bloom pass turns into a glow.
 */

export const crystalVertexShader = /* glsl */ `
uniform float uTime;
uniform float uDistortion;
uniform float uFrequency;
uniform float uPointer;

varying vec3 vNormal;
varying vec3 vWorldPosition;
varying float vDisplacement;
varying vec2 vUv;

${simplexNoise}

void main() {
  vUv = uv;

  // Two octaves of noise: a slow swelling base + faster surface ripples.
  float t = uTime * 0.35;
  float n1 = snoise(position * uFrequency + vec3(t));
  float n2 = snoise(position * (uFrequency * 2.4) - vec3(t * 1.6));
  float displacement = (n1 * 0.7 + n2 * 0.3) * uDistortion;

  // Pointer adds an extra surge of energy when the user moves.
  displacement += n1 * uPointer * 0.25;

  vDisplacement = displacement;

  vec3 displaced = position + normal * displacement;

  vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
  vWorldPosition = worldPosition.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);

  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`;

export const crystalFragmentShader = /* glsl */ `
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uFresnelPower;
uniform float uGlow;

varying vec3 vNormal;
varying vec3 vWorldPosition;
varying float vDisplacement;
varying vec2 vUv;

void main() {
  vec3 viewDir = normalize(cameraPosition - vWorldPosition);
  float fresnel = pow(1.0 - clamp(dot(normalize(vNormal), viewDir), 0.0, 1.0), uFresnelPower);

  // Base colour driven by displacement → energetic ridges read brighter.
  float ramp = clamp(vDisplacement * 2.2 + 0.5, 0.0, 1.0);
  vec3 base = mix(uColorA, uColorB, ramp);

  // Iridescent sheen that drifts over the surface.
  float sheen = 0.5 + 0.5 * sin(vUv.y * 9.0 + uTime * 0.8 + vDisplacement * 6.0);
  base = mix(base, uColorC, sheen * 0.25);

  // Rim glow — this is what Bloom amplifies.
  float pulse = 0.6 + 0.4 * sin(uTime * 1.4);
  vec3 color = base + uColorC * fresnel * uGlow * pulse;

  // Deepen the core so the silhouette stays legible against bloom.
  color *= mix(0.35, 1.0, fresnel + ramp * 0.4);

  gl_FragColor = vec4(color, 1.0);
}
`;
