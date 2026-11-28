import { defineConfig } from "astro/config";

import cloudflare from "@astrojs/cloudflare";

import sitemap from "@astrojs/sitemap";

import { alternatesFor, htmlLang, langs } from "./src/i18n.ts";

export default defineConfig({
  output: "static",
  site: "https://adarshayoga.es",
  adapter: cloudflare(),
  integrations: [
    sitemap({
      // Each page lists its twin in the other language, as the hreflang links
      // in BaseLayout do. The sitemap's own i18n option cannot do this: it
      // pairs pages by path, and the Catalan pages have slugs of their own.
      serialize(item) {
        const alternates = alternatesFor(new URL(item.url).pathname);
        if (alternates) {
          item.links = langs.map((lang) => ({
            lang: htmlLang[lang],
            url: new URL(alternates[lang], "https://adarshayoga.es").href,
          }));
        }
        return item;
      },
    }),
  ],
});