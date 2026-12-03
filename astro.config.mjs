import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  /** Domain kanonik (non-www) — dipakai canonical, sitemap, dan robots. */
  site: "https://jayy.my.id",

  /** Situs satu halaman: seluruh CSS di-inline ke HTML → nol request CSS render-blocking. */
  build: {
    inlineStylesheets: "always",
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
