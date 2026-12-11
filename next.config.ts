import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // A helyi, beépített adatbázis (PGlite) WebAssembly fájljai miatt.
  serverExternalPackages: ["@electric-sql/pglite"],
  // Az adatbázis-migrációk kerüljenek bele a Vercelre feltöltött csomagba.
  outputFileTracingIncludes: {
    "/**": ["./drizzle/**/*"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
