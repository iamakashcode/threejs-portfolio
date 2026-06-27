"use client";

import { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import CanvasFallback from "./CanvasFallback";

// WebGL must never render on the server — load the Canvas client-side only.
const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <CanvasFallback />,
});

/** Detect a usable WebGL context before we ever mount the Canvas. */
function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

/** Catches any error from the 3D subtree and degrades to the CSS fallback. */
class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.error("[WebGL] scene error — falling back to CSS background:", error);
  }
  render() {
    if (this.state.failed) return <CanvasFallback />;
    return this.props.children;
  }
}

export default function Experience() {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(hasWebGL());
  }, []);

  if (!supported) return <CanvasFallback />;

  return (
    <CanvasErrorBoundary>
      <Scene />
    </CanvasErrorBoundary>
  );
}
