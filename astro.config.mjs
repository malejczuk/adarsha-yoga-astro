import { defineConfig } from "astro/config";

import cloudflare from "@astrojs/cloudflare";

import sitemap from "@astrojs/sitemap";

export default defineConfig({
  output: "static",
  site: "https://adarshayoga.es",
  // Every page is prerendered, so the site needs neither of the adapter's
  // runtime services: images are optimised at build time rather than by
  // Cloudflare Images, and there is no KV-backed session store.
  adapter: cloudflare({ imageService: "compile" }),
  session: false,
  // Old addresses that moved. The Cloudflare adapter turns these into
  // permanent (301) redirects in the built _redirects file.
  redirects: {
    "/oficina": "/yoga-para-eventos/",
  },
  integrations: [sitemap()]
});