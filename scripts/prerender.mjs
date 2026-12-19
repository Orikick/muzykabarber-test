// Генерує статичний HTML для кожної сторінки (для SEO), а також sitemap.xml і robots.txt.
// Запускається автоматично в кінці `npm run build`.
//
//   dist/                → клієнтська збірка (vite build)
//   dist-ssr/            → серверна збірка src/entry-server.jsx (vite build --ssr), видаляється в кінці

import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

const { render, getPageMeta, getPrerenderRoutes, renderHeadTags, site } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
);

const template = await readFile(join(distDir, 'index.html'), 'utf-8');

function buildPage(url) {
  const html = render(url);
  const head = renderHeadTags(getPageMeta(url));
  return template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);
}

async function writePage(url, fileName = 'index.html') {
  const dir = join(distDir, ...url.split('/').filter(Boolean));
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, fileName), buildPage(url));
}

const routes = getPrerenderRoutes();
for (const url of routes) {
  await writePage(url);
  console.log(`  ✓ ${url}`);
}

// 404 — більшість хостингів (Netlify, Cloudflare Pages, GitHub Pages) віддають dist/404.html
await writeFile(join(distDir, '404.html'), buildPage('/404/'));
console.log('  ✓ 404.html');

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((url) => `  <url><loc>${site.url}${url}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
await writeFile(join(distDir, 'sitemap.xml'), sitemap);

// robots.txt
await writeFile(join(distDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

await rm(ssrDir, { recursive: true, force: true });
console.log(`\nPrerender: ${routes.length} сторінок + 404, sitemap.xml, robots.txt`);
