// @ts-check
import { defineConfig } from "astro/config";
import node from "@astrojs/node";

// Compute-only fixture: no UI integrations, so the build emits no client assets.
export default defineConfig({
  output: "server",
  adapter: node({ mode: "standalone" }),
});
