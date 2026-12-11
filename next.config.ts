import type { NextConfig } from "next";

// Static export: GitHub Pages serves plain files, there is no Node server.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
