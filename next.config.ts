import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Bundle ESM survey dependencies into the serverless page renderer.
  transpilePackages: ["cip-179", "@noble/hashes"],
  // Pin the trace root to this project so Next stops picking up a stray
  // package-lock.json one level up (D:\Coding\package-lock.json) and warning
  // about an inferred workspace root.
  outputFileTracingRoot: path.join(__dirname),
  i18n: {
    locales: ["en", "de", "fr", "es", "pt", "ja", "zh"],
    defaultLocale: "en",
    // localeDetection is enabled by default in Next.js 15
  },
  webpack: (config, { dev, isServer }) => {
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        "@peculiar/webcrypto$": path.join(
          __dirname,
          "src/lib/browserWebCrypto.ts",
        ),
      };
    }
    // Windows file locking causes webpack cache corruption during HMR
    // ("Cannot find module './chunks/vendor-chunks/next.js'" errors)
    // Using in-memory cache in dev avoids the filesystem rename issue
    if (dev) {
      config.cache = {
        type: "memory",
      };
    }
    return config;
  },
};

export default nextConfig;
