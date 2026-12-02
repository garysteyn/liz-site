// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Set this to the real domain once you have one (used for canonical URLs / sitemap later).
  site: "https://example.com",
  vite: {
    plugins: [tailwindcss()],
  },
});
