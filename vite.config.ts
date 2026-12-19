import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import legacy from "@vitejs/plugin-legacy";
import { defineConfig, type Plugin } from "vite";
import { PAGE_SEO_CONFIG } from "./src/utils/seo";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = "https://carnavaldacc.site";

const ROUTES = Object.entries(PAGE_SEO_CONFIG);

const escapeHtmlAttr = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

function generateRouteStaticHtmlPlugin(): Plugin {
  return {
    name: "generate-route-static-html",
    apply: "build",
    closeBundle() {
      const distDir = path.resolve(__dirname, "dist");
      const baseIndexPath = path.join(distDir, "index.html");
      if (!fs.existsSync(baseIndexPath)) return;

      const baseHtml = fs.readFileSync(baseIndexPath, "utf8");

      for (const [route, spec] of ROUTES) {
        const canonicalUrl = route === "home" ? `${SITE_URL}/` : `${SITE_URL}/${route}`;
        const imageUrl = `${SITE_URL}${spec.image}`;
        const safeTitle = escapeHtmlAttr(spec.title);
        const safeDesc = escapeHtmlAttr(spec.description);
        const safeImageAlt = escapeHtmlAttr(spec.imageAlt);

        let routeHtml = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(
            /<meta name="title" content="[^"]*"\s*\/?>/,
            `<meta name="title" content="${safeTitle}" />`
          )
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
            `<meta name="description" content="${safeDesc}" />`
          )
          .replace(
            /<link rel="canonical" href="[^"]*"\s*\/?>/,
            `<link rel="canonical" href="${canonicalUrl}" />`
          )
          .replace(
            /<meta property="og:url" content="[^"]*"\s*\/?>/,
            `<meta property="og:url" content="${canonicalUrl}" />`
          )
          .replace(
            /<meta property="og:title" content="[^"]*"\s*\/?>/,
            `<meta property="og:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:description" content="${safeDesc}" />`
          )
          .replace(
            /<meta property="og:image" content="[^"]*"\s*\/?>/,
            `<meta property="og:image" content="${imageUrl}" />`
          )
          .replace(
            /<meta property="og:image:secure_url" content="[^"]*"\s*\/?>/,
            `<meta property="og:image:secure_url" content="${imageUrl}" />`
          )
          .replace(
            /<meta property="og:image:alt" content="[^"]*"\s*\/?>/,
            `<meta property="og:image:alt" content="${safeImageAlt}" />`
          )
          .replace(
            /<meta name="twitter:url" content="[^"]*"\s*\/?>/,
            `<meta name="twitter:url" content="${canonicalUrl}" />`
          )
          .replace(
            /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
            `<meta name="twitter:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
            `<meta name="twitter:description" content="${safeDesc}" />`
          )
          .replace(
            /<meta name="twitter:image" content="[^"]*"\s*\/?>/,
            `<meta name="twitter:image" content="${imageUrl}" />`
          )
          .replace(
            /<meta name="twitter:image:alt" content="[^"]*"\s*\/?>/,
            `<meta name="twitter:image:alt" content="${safeImageAlt}" />`
          );

        const routeDir = route === "home" ? distDir : path.join(distDir, route);
        fs.mkdirSync(routeDir, { recursive: true });
        fs.writeFileSync(path.join(routeDir, "index.html"), routeHtml, "utf8");
      }

      // The Admin Console lives at /admin — pre-render the base shell there
      // so the route works on any static host (Vercel serves dist/admin/).
      const adminDir = path.join(distDir, "admin");
      fs.mkdirSync(adminDir, { recursive: true });
      fs.writeFileSync(path.join(adminDir, "index.html"), baseHtml, "utf8");
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    legacy({
      targets: ["defaults", "not IE 11"],
      modernTargets: ["chrome >= 84", "safari >= 14.1", "firefox >= 78", "edge >= 84"],
    }),
    generateRouteStaticHtmlPlugin(),
  ],
  build: {
    target: "es2020",
  },
  base: "/",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    allowedHosts: true,
    host: "0.0.0.0",
  },
  preview: {
    allowedHosts: true,
    port: 5173,
    host: "0.0.0.0",
  },
});
