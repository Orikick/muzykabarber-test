// Конвертує оригінальні фото з папки images-original/ у WebP (public/images/).
// Запуск:  npm run images:optimize
//
// Куди класти нові фото: images-original/<папка>/<назва>.(jpg|png)
//   barbers/   портрети барберів  → обрізка до 4:5 (верх кадру), 600 px завширшки
//   services/  круглі фото послуг → 400 px, з прозорістю
//   lookbook/  фото робіт         → до 900 px завширшки
//   brand/     фото команди/салону → до 1600 px завширшки
// + з brand/hero.* автоматично робиться og-image.jpg 1200×630 (прев'ю для соцмереж).

import { mkdir, readdir, stat } from 'node:fs/promises';
import { dirname, extname, join, basename, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcRoot = join(root, 'images-original');
const outRoot = join(root, 'public', 'images');

const RULES = {
  barbers: (img, meta) =>
    img
      // на фото зі старого сайту внизу підпис — беремо верхню частину кадру 4:5
      .extract({ left: 0, top: 0, width: meta.width, height: Math.min(meta.height, Math.round(meta.width * 1.25)) })
      .resize({ width: 600, withoutEnlargement: true })
      .flatten({ background: '#070707' })
      .webp({ quality: 80 }),
  services: (img) => img.resize({ width: 400, withoutEnlargement: true }).webp({ quality: 85, alphaQuality: 90 }),
  lookbook: (img) => img.resize({ width: 900, withoutEnlargement: true }).webp({ quality: 78 }),
  brand: (img) => img.resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78 }),
};
const DEFAULT_RULE = (img) => img.resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 });

const RASTER = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tif', '.tiff']);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (RASTER.has(extname(entry.name).toLowerCase())) yield full;
  }
}

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;
let totalBefore = 0;
let totalAfter = 0;

for await (const file of walk(srcRoot)) {
  const rel = relative(srcRoot, file);
  const folder = rel.split(/[\\/]/)[0];
  const outFile = join(outRoot, dirname(rel), `${basename(rel, extname(rel))}.webp`);
  await mkdir(dirname(outFile), { recursive: true });

  const image = sharp(file).rotate(); // rotate() — враховує EXIF-орієнтацію з телефона
  const meta = await image.metadata();
  const rule = RULES[folder] ?? DEFAULT_RULE;
  await rule(image, meta).toFile(outFile);

  const before = (await stat(file)).size;
  const after = (await stat(outFile)).size;
  totalBefore += before;
  totalAfter += after;
  console.log(`✓ ${rel} → ${relative(root, outFile)}  ${kb(before)} → ${kb(after)}`);

  // Прев'ю для соцмереж (Facebook, Telegram, Viber) — у JPG, бо WebP підтримують не всі
  if (folder === 'brand' && basename(rel, extname(rel)) === 'hero') {
    const ogFile = join(outRoot, 'brand', 'og-image.jpg');
    await sharp(file).rotate().resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 80, mozjpeg: true }).toFile(ogFile);
    console.log(`✓ ${rel} → ${relative(root, ogFile)} (1200×630)`);
  }
}

console.log(`\nРазом: ${kb(totalBefore)} → ${kb(totalAfter)} (−${Math.round((1 - totalAfter / totalBefore) * 100)}%)`);
