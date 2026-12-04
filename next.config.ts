import type { NextConfig } from "next";

const config: NextConfig = {
  // GitHub Pages serves plain files, so the site is exported, not run.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
