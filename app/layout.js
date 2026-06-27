import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Desire Div — Cinematic Digital Design Studio | Gurgaon",
  description:
    "Desire Div is an award-grade design & technology studio in Gurgaon, India, crafting immersive, real-time 3D web experiences. Where brand, motion and WebGL collide.",
  keywords: [
    "web design agency",
    "website designing company in Gurgaon",
    "Desire Div",
    "3D website",
    "WebGL",
    "creative development",
    "Three.js",
    "award winning",
  ],
  openGraph: {
    title: "Desire Div — Cinematic Digital Design Studio",
    description:
      "Immersive, award-grade real-time 3D web experiences from Gurgaon, India.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#04050a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="grain bg-ink-900 font-body antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
