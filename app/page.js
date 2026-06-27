"use client";

import { useState } from "react";
import Experience from "@/components/three/Experience";
import Cursor from "@/components/ui/Cursor";
import Navbar from "@/components/ui/Navbar";
import Preloader from "@/components/ui/Preloader";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import AboutUs from "@/components/sections/AboutUs";
import Contact from "@/components/sections/Contact";

export default function Home() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Preloader onComplete={() => setReady(true)} />

      <Cursor />
      <ScrollProgress />
      <Navbar ready={ready} />

      {/* Persistent WebGL stage, fixed behind all content */}
      <Experience />

      {/* Readability veil sitting between the canvas and the content */}
      <div className="scene-veil pointer-events-none fixed inset-0 z-[1]" />

      <main className="relative z-10">
        <Hero ready={ready} />
        <About />
        <Services />
        <Work />
        <WhyChooseUs />
        <AboutUs />
        <Contact />
      </main>
    </>
  );
}
