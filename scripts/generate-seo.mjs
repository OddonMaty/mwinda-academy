// Génère public/sitemap.xml et public/robots.txt avant chaque build.
// Tant que SITE.domainLive est false (src/data/site.ts), aucun plan du site n'est publié.
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const site = readFileSync(join(root, "src/data/site.ts"), "utf8");
const news = readFileSync(join(root, "src/data/news.ts"), "utf8");

const live = /domainLive:\s*true/.test(site);
const base = (/websiteUrl:\s*"([^"]+)"/.exec(site)?.[1] ?? "").replace(/\/$/, "");
const sitemapPath = join(root, "public", "sitemap.xml");
const robotsPath = join(root, "public", "robots.txt");

const robots = ["User-agent: *", "Allow: /", "Disallow: /admin"];

if (live && base) {
  const courseSlugs = [...site.matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((m) => m[1]);
  const newsSlugs = [...news.matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((m) => m[1]);
  const paths = [
    "/",
    "/formations",
    ...courseSlugs.map((s) => `/formations/${s}`),
    "/realisations",
    "/actualites",
    ...newsSlugs.map((s) => `/actualites/${s}`),
    "/a-propos",
    "/inscription",
    "/contact",
    "/reglement",
    "/mentions-legales",
    "/confidentialite",
    "/conditions",
  ];
  const day = new Date().toISOString().slice(0, 10);
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths.map((p) => `  <url><loc>${base}${p === "/" ? "" : p}</loc><lastmod>${day}</lastmod></url>`).join("\n") +
    `\n</urlset>\n`;
  writeFileSync(sitemapPath, xml);
  robots.push(`Sitemap: ${base}/sitemap.xml`);
  console.log(`[seo] sitemap.xml : ${paths.length} pages`);
} else {
  if (existsSync(sitemapPath)) rmSync(sitemapPath);
  console.log("[seo] domaine non actif : pas de sitemap");
}
writeFileSync(robotsPath, robots.join("\n") + "\n");
