// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Set this to the real domain once you have one (used for canonical URLs / sitemap later).
  site: "https://example.com",
  // Listen on all interfaces so the dev container's port forwarding can reach the dev server.
  server: { host: true },
  vite: {
    plugins: [tailwindcss()],
  },
});
