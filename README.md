# Desire Div — Cinematic 3D Agency Portfolio

An award-grade, fully 3D web design agency site. A persistent WebGL stage (a
shader-displaced "core" + glowing particle field) lives behind the entire page
while the camera travels on scroll and the content is choreographed with GSAP,
Framer Motion and Lenis inertia scrolling.

## Tech stack

- **Next.js** (App Router, JavaScript only)
- **Tailwind CSS** (custom dark/neon design tokens)
- **React Three Fiber** + **Three.js** (custom GLSL shaders)
- **@react-three/postprocessing** (Bloom, Chromatic Aberration, Noise, Vignette)
- **GSAP ScrollTrigger** (scroll-triggered reveals)
- **Framer Motion** (entrances + micro-interactions)
- **Lenis** (smooth inertia scroll, synced to the GSAP ticker)

## Run it

```bash
npm install        # already done
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## What's inside

| Requirement              | Where it lives                                                        |
| ------------------------ | -------------------------------------------------------------------- |
| Smooth inertia scroll    | `components/providers/SmoothScrollProvider.js` (Lenis + GSAP ticker) |
| GSAP ScrollTrigger       | `components/ui/Reveal.js`, `AnimatedHeading.js`                      |
| WebGL shaders            | `components/three/shaders/*` (simplex-noise vertex displacement, fresnel) |
| Bloom + distortion       | `components/three/Effects.js`                                        |
| Mouse interaction        | `lib/store.js` pointer bridge → Crystal / Particles / CameraRig     |
| Parallax movement        | `Particles.js`, `CameraRig.js`                                       |
| Camera animation on scroll | `components/three/CameraRig.js`                                    |
| Dynamic lighting         | `components/three/Lights.js` (orbiting coloured lights)             |
| Hover micro-interactions | `MagneticButton.js`, `Cursor.js`, `Services.js`, `Work.js`          |
| Preloader / boot         | `components/ui/Preloader.js`                                         |

## Architecture notes

- The Canvas is mounted once via `Experience.js` (dynamic import, `ssr: false`)
  and is **fixed behind all DOM**, so the scene never remounts and the camera can
  travel continuously as you scroll.
- DOM ↔ WebGL communicate through a tiny mutable bridge (`lib/store.js`) that is
  written by Lenis/pointer events and **sampled inside the render loop** — no
  React re-renders at 60fps.

## Make it yours

- **Brand name / copy:** search for `Desire Div` and the section text in `components/sections/*`.
- **Colour palette:** `tailwind.config.js` (`glow.cyan/violet/magenta`, `ink.*`)
  and the shader uniform colours in `components/three/Crystal.js`.
- **Projects:** edit the `projects` array in `components/sections/Work.js`.
- **Effect intensity:** tune `Bloom` / camera path in `Effects.js` & `CameraRig.js`.
