"use client";

/**
 * Shown when WebGL is unavailable (e.g. hardware acceleration disabled) or if
 * the 3D scene errors. A pure-CSS aurora so the page still feels intentional.
 */
export default function CanvasFallback() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink-900">
      <div className="absolute left-1/2 top-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(57,231,255,0.18),transparent_60%)] blur-3xl animate-float" />
      <div className="absolute left-[30%] top-[40%] h-[50vmax] w-[50vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,255,0.16),transparent_60%)] blur-3xl animate-float [animation-delay:-2s]" />
      <div className="absolute left-[70%] top-[60%] h-[45vmax] w-[45vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,79,209,0.12),transparent_60%)] blur-3xl animate-float [animation-delay:-4s]" />
    </div>
  );
}
