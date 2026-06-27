/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // Three.js / R3F ecosystem ships ESM; transpile for safe bundling.
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei", "@react-three/postprocessing"],
};

export default nextConfig;
