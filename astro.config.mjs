import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel/serverless";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://merit.mericloud.tech",
  output: "server",
  adapter: vercel(),
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404") && !page.includes("/contact/thanks"),
    }),
  ],
  compressHTML: true,
  security: {
    checkOrigin: false,
  },
  redirects: {
    "/404": "/",
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  build: {
    inlineStylesheets: "auto",
  },
  vite: {
    build: {
      cssMinify: "lightningcss",
    },
  },
});
