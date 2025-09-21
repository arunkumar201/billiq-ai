import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["index.ts"],
  format: ["cjs", "esm"],
  target: "es2022",
  sourcemap: false,
  dts: false, // Disable built-in DTS generation to avoid Prisma issues
  clean: true,
  treeshake: true,
  splitting: false,
  minify: true,
  external: ["@prisma/client", "prisma", "../generated/client"],
  bundle: true, // Bundle everything including generated client
  skipNodeModulesBundle: true,
  outDir: "dist",
  noExternal: [], // Include generated client in bundle
  esbuildOptions: (options) => {
    options.conditions = ["module"];
    options.mainFields = ["module", "main"];
  },
});
