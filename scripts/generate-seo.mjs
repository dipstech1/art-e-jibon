// Generates sitemap.xml + robots.txt for the primary domain.
import { writeFileSync } from "node:fs";
const configuredUrl = process.env.SITE_URL || process.env.VITE_SITE_URL || "https://artejibon.com";
const base = new URL(configuredUrl).origin;
const paths = ["/", "/gallery", "/art-classes", "/fabric-art", "/mehendi-wedding-art", "/about", "/contact"];
const urls = base ? paths.map(path => `  <url><loc>${new URL(path, base).href}</loc></url>`).join("\n") : "";
writeFileSync("public/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
writeFileSync("public/robots.txt", `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${base}/sitemap.xml\n` : ""}`);
console.log("SEO files generated for", base);
