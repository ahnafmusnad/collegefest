import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import legacy from "@vitejs/plugin-legacy";
import { defineConfig, type Plugin } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = "https://carnavaldacc.site";

interface RouteSeoSpec {
  route: string;
  title: string;
  description: string;
  keywords: string;
  image: string;
  imageAlt: string;
}

const SUBROUTE_SEO: RouteSeoSpec[] = [
  {
    route: "description",
    title: "Fest Chronicle, Schedule & Campus Map | Carnaval da Chittagong College 2026",
    description:
      "Explore the official two-day event schedule (December 25–26, 2026), heritage campus venue map, festival lore, and FAQs for Carnaval da Chittagong College at Chawkbazar, Chattogram.",
    keywords:
      "CDCC Schedule, Carnaval da Chittagong College Dates, Chittagong College Campus Map, December 25 26 2026 Fest, Chawkbazar Chittagong College Event, Parade Ground Chittagong College, CDCC FAQ",
    image: "/images/hero-castle.webp",
    imageAlt: "The Red Citadel of Chittagong College under a winter storm",
  },
  {
    route: "clubs",
    title:
      "Chittagong College Clubs — CCPAC, CCELLC (The Muses), CCDS & CCPS | Carnaval da Chittagong College",
    description:
      "Official page of the Four Great Clubs of Chittagong College hosting Carnaval da Chittagong College: Chittagong College Physics & Astronomy Club (CCPAC), Chittagong College English Language & Literature Club — The Muses (CCELLC), Chittagong College Debating Society (CCDS), and Chittagong College Photographic Society (CCPS). Explore club lore, achievements, leadership & events.",
    keywords:
      "Chittagong College Clubs, Chittagong College Physics and Astronomy Club, CCPAC, Chittagong College English Language and Literature Club, The Muses Chittagong College, CCELLC, Chittagong College Debating Society, CCDS, Chittagong College Photographic Society, CCPS, Chittagong College Student Organizations, Four Great Houses CDCC",
    image: "/images/four-houses-heraldry.webp",
    imageAlt: "The Four Great Clubs of Chittagong College — CCPAC, CCELLC, CCDS & CCPS",
  },
  {
    route: "segments",
    title: "19 Competition Segments & Rulebooks | Carnaval da Chittagong College 2026",
    description:
      "Browse all 19 competition segments at Carnaval da Chittagong College: National Debate Fest, Team Physics Auction, Physics Olympiad, English Olympiad, Team Quiz, Treasure Hunt, Macro Photography, Colour Hunt, Scientific Article Writing, Why is it Debatable?, Explaining the Theory, Where Words Bloom, Canvas of Tales, Rewrite the History, Flip the Script, Defend the Character, Scrapbook and Academic Meme.",
    keywords:
      "CDCC Segments, National Debate Fest Chittagong College, Team Physics Auction, Physics Olympiad 2026, English Olympiad 2026, Macro Photography Contest, Treasure Hunt, Colour Hunt, Scientific Article Writing, Academic Meme Contest",
    image: "/images/tour.webp",
    imageAlt: "The Tournament Arenas of Carnaval da Chittagong College",
  },
  {
    route: "sponsorships",
    title: "Sponsorship Tiers & Brand Partnerships | Carnaval da Chittagong College 2026",
    description:
      "Partner with Carnaval da Chittagong College 2026. Explore Title, Platinum, and Gold sponsorship tiers reaching 1,000+ on-campus participants from 25+ institutions and 1,000,000+ digital impressions.",
    keywords:
      "CDCC Sponsorship, Sponsor Chittagong College Fest, Event Sponsorship Bangladesh, College Festival Brand Partnership Chattogram, Iron Bank CDCC",
    image: "/images/college-winter-citadel.webp",
    imageAlt: "The Iron Bank Vault — Sponsorships at Carnaval da Chittagong College",
  },
  {
    route: "qna",
    title: "Q&A — Ask the Organisers | Carnaval da Chittagong College 2026",
    description:
      "Confused about registration, segments, venues or schedules? Ask the core organisers of Carnaval da Chittagong College — real answers from the Small Council, published for everyone.",
    keywords:
      "CDCC Q&A, Carnaval da Chittagong College Questions, Chittagong College Fest Help, CDCC Registration Help, Ask the Organisers, CDCC FAQ, Fest Queries Chattogram",
    image: "/images/qna-hall.webp",
    imageAlt:
      "The Small Council chamber answering questions about Carnaval da Chittagong College",
  },
  {
    route: "organizers",
    title: "The Small Council & Organizing Committee | Carnaval da Chittagong College 2026",
    description:
      "Meet the Small Council, Chief Patron Prof. Mohammad Mozahidul Islam Chowdhury (Principal, Chittagong College), club presidents, convenors, and the 120+ student volunteer corps behind Carnaval da Chittagong College.",
    keywords:
      "CDCC Organizers, Chittagong College Principal, Small Council CDCC, Carnaval da Chittagong College Committee, Chittagong College Student Leaders",
    image: "/images/small-council-chamber.webp",
    imageAlt: "The Small Council Chamber — Organizers of Carnaval da Chittagong College",
  },
];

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

      for (const spec of SUBROUTE_SEO) {
        const canonicalUrl = `${SITE_URL}/${spec.route}`;
        const imageUrl = `${SITE_URL}${spec.image}`;
        const safeTitle = escapeHtmlAttr(spec.title);
        const safeDesc = escapeHtmlAttr(spec.description);
        const safeKeywords = escapeHtmlAttr(spec.keywords);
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
            /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/,
            `<meta name="keywords" content="${safeKeywords}" />`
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

        const routeDir = path.join(distDir, spec.route);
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

/**
 * Compatibility pass over the BUILT stylesheet, aimed at old in-app
 * browsers (Instagram/FB WebViews, stale Android System WebView, iOS < 15.4):
 *
 *  1. Flatten CSS cascade layers. Tailwind 4 wraps theme/base/components/
 *     utilities in `@layer` blocks; browsers that don't know cascade layers
 *     (Chrome < 99, Safari < 15.4) discard the ENTIRE block, so the site
 *     renders completely unstyled there. Unwrapping the blocks in place —
 *     preserving Tailwind's output order (theme → base → components →
 *     utilities) — reproduces the same cascade through ordinary
 *     specificity/order rules, at zero cost for modern browsers.
 *  2. Lower the `inset` shorthand (Chrome 87+ / Safari 14.1+) to
 *     top/right/bottom/left longhands so positioning utilities survive.
 *
 * Modern browsers are unaffected in practice: flattened CSS cascades
 * identically for Tailwind's layer ordering, and the longhands are the
 * exact expansion of the shorthand.
 */
function legacyCssCompatPlugin(): Plugin {
  /** Split a CSS value on whitespace that is not inside parentheses/brackets. */
  const splitTopLevel = (value: string): string[] => {
    const parts: string[] = [];
    let current = "";
    let depth = 0;
    for (const ch of value) {
      if (ch === "(" || ch === "[") depth += 1;
      else if (ch === ")" || ch === "]") depth -= 1;
      if (depth === 0 && (ch === " " || ch === "\t" || ch === "\n" || ch === "\r")) {
        if (current) parts.push(current);
        current = "";
        continue;
      }
      current += ch;
    }
    if (current) parts.push(current);
    return parts;
  };

  /** `inset: a [b] [c] [d]` → `top/bottom + right/left` longhands. */
  const lowerInset = (css: string): string =>
    css.replace(
      /(?<![A-Za-z0-9_$-])inset\s*:\s*([^;}]+)/g,
      (match: string, rawValue: string) => {
        const value = rawValue.trim();
        // Keyword values expand to the same initial longhand values — drop them.
        if (/^(initial|inherit|unset|revert|revert-layer|auto)$/.test(value)) return "";
        const parts = splitTopLevel(value);
        let sides: string[] | null = null;
        if (parts.length === 1) sides = [parts[0], parts[0], parts[0], parts[0]];
        else if (parts.length === 2) sides = [parts[0], parts[1], parts[0], parts[1]];
        else if (parts.length === 3) sides = [parts[0], parts[1], parts[2], parts[1]];
        else if (parts.length === 4) sides = parts;
        if (!sides) return match;
        return `top:${sides[0]};right:${sides[1]};bottom:${sides[2]};left:${sides[3]}`;
      }
    );

  /** Unwrap every `@layer … { … }` block in place; drop `@layer …;` statements. */
  const flattenLayers = (css: string): string => {
    let out = "";
    let i = 0;
    const n = css.length;

    while (i < n) {
      const ch = css[i];

      // Comments verbatim
      if (ch === "/" && css[i + 1] === "*") {
        const end = css.indexOf("*/", i + 2);
        const stop = end === -1 ? n : end + 2;
        out += css.slice(i, stop);
        i = stop;
        continue;
      }

      // Strings verbatim
      if (ch === '"' || ch === "'") {
        let j = i + 1;
        while (j < n) {
          if (css[j] === "\\") { j += 2; continue; }
          if (css[j] === ch) { j += 1; break; }
          j += 1;
        }
        const stop = Math.min(j, n);
        out += css.slice(i, stop);
        i = stop;
        continue;
      }

      if (ch === "@") {
        let j = i + 1;
        while (j < n && /[A-Za-z0-9_-]/.test(css[j])) j += 1;
        if (css.slice(i + 1, j).toLowerCase() === "layer") {
          // Prelude ends at the first `;` (ordering statement) or `{` (block)
          let k = j;
          while (k < n && css[k] !== ";" && css[k] !== "{") k += 1;
          if (css[k] === ";") {
            i = k + 1; // drop the statement
            continue;
          }
          if (css[k] === "{") {
            // Find the matching close brace (nesting-, string- and comment-aware)
            let depth = 1;
            let m = k + 1;
            while (m < n && depth > 0) {
              const c2 = css[m];
              if (c2 === "/" && css[m + 1] === "*") {
                const e = css.indexOf("*/", m + 2);
                m = e === -1 ? n : e + 2;
                continue;
              }
              if (c2 === '"' || c2 === "'") {
                const q = c2;
                m += 1;
                while (m < n) {
                  if (css[m] === "\\") { m += 2; continue; }
                  if (css[m] === q) { m += 1; break; }
                  m += 1;
                }
                continue;
              }
              if (c2 === "{") { depth += 1; m += 1; continue; }
              if (c2 === "}") {
                depth -= 1;
                if (depth === 0) break;
                m += 1;
                continue;
              }
              m += 1;
            }
            out += flattenLayers(css.slice(k + 1, m)); // recurse: nested layers too
            i = m + 1; // skip the layer's closing brace
            continue;
          }
        }
      }

      out += ch;
      i += 1;
    }

    return out;
  };

  return {
    name: "legacy-css-compat",
    apply: "build",
    closeBundle() {
      const assetsDir = path.resolve(__dirname, "dist/assets");
      if (!fs.existsSync(assetsDir)) return;
      for (const file of fs.readdirSync(assetsDir)) {
        if (!file.endsWith(".css")) continue;
        const filePath = path.join(assetsDir, file);
        const original = fs.readFileSync(filePath, "utf8");
        const next = lowerInset(flattenLayers(original));
        if (next !== original) fs.writeFileSync(filePath, next, "utf8");
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    legacy({
      // Legacy bundle — the fallback for browsers WITHOUT full ES-module
      // support (old Instagram/FB in-app WebViews, stale Android System
      // WebView, older iOS) AND for module-capable browsers that fail to
      // parse the modern bundle (vite's inline fallback re-routes them here).
      // The floor must be genuinely old or the "legacy" chunks still contain
      // syntax those browsers cannot parse — which is exactly what broke the
      // site in old Instagram browsers. ES5 + core-js + SystemJS.
      targets: [
        "chrome >= 49",
        "edge >= 18",
        "firefox >= 52",
        "opera >= 36",
        "safari >= 10.1",
        "ios_saf >= 10",
        "android >= 6",
      ],
      // Modern bundle — floor at the oldest module-capable browser (Chrome
      // 61). Chrome 61's syntax level is a conservative floor for every
      // module-capable browser (Safari 11, Firefox 60, Edge 79 all parse
      // chrome61-level output); runtime-API gaps in those older browsers
      // (globalThis, Promise.allSettled, Array.flat, ...) are covered by
      // full core-js via modernPolyfills. NB: keep this a single query —
      // esbuild rejects multi-browser target arrays for destructuring
      // lowering ("Transforming destructuring ... is not supported yet").
      modernTargets: ["chrome >= 61"],
      modernPolyfills: true,
    }),
    generateRouteStaticHtmlPlugin(),
    legacyCssCompatPlugin(),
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
  },
  preview: {
    allowedHosts: true,
    port: 5173,
    host: "0.0.0.0",
  },
});
