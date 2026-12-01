// @ts-check
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import { resolveAnalytics } from "./src/lib/analytics.ts";
import { resolveMode } from "./src/lib/astro-mode.ts";

const isDev = process.env.NODE_ENV === "development";

// See src/lib/astro-mode.ts for why the mode cannot come from NODE_ENV.
const mode = resolveMode(process.argv, isDev);

// Vite reads .env, .env.local, .env.[mode] and .env.[mode].local; gives the
// later files precedence; and never overrides a real environment variable.
// This file runs before Vite does, so it has to land on the same value.
// Loading the four files in reverse precedence order relies on
// process.loadEnvFile keeping the first value it sees, and real variables are
// already in process.env, so they win the way Vite intends. Reading only .env
// would let a value set in .env.[mode] reach the component through Vite but
// not the policy built below — the mismatch this wiring exists to remove.
const envDir = new URL(".", import.meta.url);
for (const name of [
  `.env.${mode}.local`,
  `.env.${mode}`,
  ".env.local",
  ".env",
]) {
  const file = fileURLToPath(new URL(name, envDir));
  if (existsSync(file)) {
    process.loadEnvFile(file);
  }
}

// One resolution feeds both the page's script tag and the policy that allows
// it, so self-hosting or disabling analytics cannot desynchronise the two.
const analytics = resolveAnalytics(process.env);
// Vercel injects VERCEL=1 on every build automatically; no dashboard
// configuration required. Vercel serves the site from its domain root,
// while GitHub Pages serves it under /DreamFolio, so the base path must
// differ per platform rather than assume GitHub Pages by default.
const isVercel = process.env.VERCEL === "1";
const base = process.env.SITE_BASE ?? (isDev || isVercel ? "/" : "/DreamFolio");

// https://astro.build/config
export default defineConfig({
  site:
    process.env.SITE_URL ||
    (isVercel && process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://dreamcoder08.github.io"),
  base,
  integrations: [sitemap()],
  server: {
    host: true,
    port: 4321,
  },
  output: "static",
  // Project slugs derive from titles, so a renamed project keeps its old URL
  // alive here instead of breaking links already shared. Astro does not
  // prefix the base onto a redirect destination, so it is joined here.
  redirects: {
    "/projects/drenyra-fiscal-command-center": `${base.replace(/\/$/, "")}/projects/drenyra-gpui/`,
    "/projects/edgetraz-agro": `${base.replace(/\/$/, "")}/projects/senzar/`,
  },
  build: {
    inlineStylesheets: "auto",
  },
  compressHTML: true,
  security: {
    // Astro hashes the inline scripts and styles it emits and writes a
    // content-security-policy <meta> tag. Meta is the only CSP channel that
    // reaches GitHub Pages, which serves no custom headers.
    csp: {
      directives: [
        "default-src 'self'",
        "base-uri 'none'",
        "object-src 'none'",
        "form-action 'none'",
        "img-src 'self' data:",
        "media-src 'self'",
        "font-src 'self'",
        `connect-src 'self'${analytics.connectOrigins
          .map((origin) => ` ${origin}`)
          .join("")}`,
      ],
      // Derived from the same resolution as the script tag, so pointing
      // analytics elsewhere updates the policy with it.
      scriptDirective: {
        resources: ["'self'", ...analytics.scriptOrigins],
      },
      // No styleSrcAttr override: the layout no longer sets inline style
      // attributes, so style attributes stay blocked rather than broadly
      // allowed. Astro still hashes the <style> blocks it emits.
    },
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      host: "0.0.0.0",
      port: 4321,
      strictPort: true,
      ws: {
        host: "localhost",
        protocol: "ws",
        clientPort: 4321,
        port: 4321,
      },
    },
  },
});
