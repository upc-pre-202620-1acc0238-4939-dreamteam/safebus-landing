import { brandMark } from "../src/brand.mjs";
import { mkdir, copyFile, writeFile, readFile } from "node:fs/promises";
import { render } from "../src/render.mjs";
import { resolve } from "node:path";
const root = new URL("../", import.meta.url);
const dest = new URL("dist/", root);
await mkdir(new URL("fonts/", dest), { recursive: true });
// Bundle enhancement layers into the existing public assets and routes.
for (const [output, sources] of [
  ["styles.css", ["styles.css", "polish.css"]],
  ["app.js", ["app.js", "motion.js"]],
]) {
  const parts = await Promise.all(
    sources.map((file) => readFile(new URL(`src/${file}`, root), "utf8")),
  );
  await writeFile(
    new URL(output, dest),
    parts.join(output.endsWith(".css") ? "\n\n" : "\n;\n"),
  );
}
for (const weight of [400, 500, 600, 700])
  await copyFile(
    new URL(
      `node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff2`,
      root,
    ),
    new URL(`fonts/inter-latin-${weight}-normal.woff2`, dest),
  );
await copyFile(
  new URL("node_modules/material-symbols/material-symbols-rounded.woff2", root),
  new URL("fonts/material-symbols-rounded.woff2", dest),
);
let siteUrl = process.env.SITE_URL || "";
if (siteUrl) {
  const parsed = new URL(siteUrl);
  if (!["http:", "https:"].includes(parsed.protocol))
    throw new Error("SITE_URL must be an HTTP(S) origin");
  siteUrl = parsed.origin;
}
for (const lang of ["en", "es"]) {
  await mkdir(new URL(`${lang}/terms/`, dest), { recursive: true });
  await writeFile(
    new URL(`${lang}/index.html`, dest),
    render(lang, { siteUrl }),
  );
  await writeFile(
    new URL(`${lang}/terms/index.html`, dest),
    render(lang, { terms: true, siteUrl }),
  );
}
await writeFile(new URL("favicon.svg", dest), brandMark({ standalone: true }));
await writeFile(
  new URL("robots.txt", dest),
  `User-agent: *\nAllow: /\nDisallow: /api/\n${siteUrl ? `Sitemap: ${siteUrl}/sitemap.xml\n` : ""}`,
);
await writeFile(
  new URL("sitemap.xml", dest),
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${siteUrl ? ["en/", "es/", "en/terms/", "es/terms/"].map((p) => `<url><loc>${siteUrl}/${p}</loc></url>`).join("") : ""}</urlset>`,
);
console.log(`Built English and Spanish pages in ${resolve("dist")}.`);
