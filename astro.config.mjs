// @ts-check
import { defineConfig } from "astro/config";
import node from "@astrojs/node";
import preact from "@astrojs/preact";

// Trust the platform's forwarded host so Astro.url and the Action origin check use the public URL.
export default defineConfig({
  output: "server",
  adapter: node({ mode: "standalone" }),
  integrations: [preact()],
  security: {
    allowedDomains: [{ hostname: "**.embr-test.windows-int.net", protocol: "https" }],
  },
});