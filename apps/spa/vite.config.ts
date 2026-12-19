import adapter from "@sveltejs/adapter-static";

import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  server: {
    // The SPA calls the API on its own origin; forward those calls to the Bun server.
    proxy: { "/api": "http://localhost:9000" },
  },
  plugins: [
    tailwindcss(),
    sveltekit({
      compilerOptions: {
        // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
        experimental: { async: true },
      },

      adapter: adapter({
        fallback: "index.html",
      }),
    }),
  ],
});
