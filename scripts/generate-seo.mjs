// Generates sitemap.xml + robots.txt. Set SITE_URL when the real domain exists: SITE_URL=https://yourdomain.com npm run build
import { writeFileSync } from "node:fs";
const base = (process.env.SITE_URL || "http://localhost:4173").replace(/\/$/, "");
const paths = ["/","/gallery","/art-classes","/fabric-punjabi-art","/mehendi-wedding-art","/about","/contact"];
writeFileSync("public/sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p=>`  <url><loc>${base}${p}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync("public/robots.txt",`User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
console.log("SEO files generated for", base);
