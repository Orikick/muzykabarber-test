// Завантажує фото та відео зі старого сайту (Readymag CDN / Dropbox).
//   фото (jpg/png) → images-original/   (далі scripts/optimize-images.mjs робить з них WebP у public/images/)
//   svg і відео    → public/
// Запуск:  npm run images   (завантаження + конвертація у WebP)
// Повторний запуск пропускає вже завантажені файли (прапорець --force — перезавантажити все).

import { mkdir, writeFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const publicRoot = join(projectRoot, 'public');
const originalsRoot = join(projectRoot, 'images-original');

// Растрові фото йдуть у images-original/ (без префікса images/), решта — у public/
function targetPath(relPath) {
  if (/\.(jpe?g|png)$/i.test(relPath)) return join(originalsRoot, relPath.replace(/^images\//, ''));
  return join(publicRoot, relPath);
}
const force = process.argv.includes('--force');

const A = 'https://c-p.rmcdn.net/62d3eff2e318af001496ef1e/3813756';
const B = 'https://c-p.rmcdn.net/6318f03f36379300279f9aef/3927299';

const files = {
  // Бренд
  'images/brand/logo.svg': `${A}/upload-fb89c31c-67ef-49e7-a992-902cdc31f911.svg`,
  'images/brand/hero.jpg': `${A}/upload-dd31380d-0978-49fb-ac48-5d2fd94b2164.jpg`,
  'images/brand/team.jpg': `${B}/image-7e4864cb-9361-407f-8ac9-0294bfe9bb80.jpg`,
  'images/brand/interior.jpg': `${A}/upload-2cd875b6-6e4a-48d5-b4c4-cf80fa312873.jpg`,
  'images/brand/work-fade.png': `${B}/image-c46e69a6-3013-4175-882e-d883074d1df4.png`,
  'images/brand/certificate.svg': `${A}/upload-7731aefa-32ad-46c0-8f61-b2ecdd95cde6.svg`,

  // Послуги (круглі фото з прайсу)
  'images/services/cholovicha-stryzhka.png': `${A}/upload-ed70bd73-79fb-4a73-b358-93ec0f6ec285.png`,
  'images/services/stryzhka-i-boroda.png': `${A}/upload-42b6f513-0618-40e1-8315-5a6cb4cbe7f8.png`,
  'images/services/stryzhka-pid-nasadku.png': `${A}/upload-71975165-c694-4d9f-9276-2d2ceefac507.png`,
  'images/services/kamufliazh-syvyny.png': `${A}/upload-b38a425a-e0d8-4517-906a-fcf16c94f959.png`,
  'images/services/ukladka.png': `${A}/upload-4905342e-e416-41cc-8081-3ae83733a300.png`,
  'images/services/stryzhka-borody.png': `${A}/upload-404feb15-b717-4126-bf04-b786111d6e7f.png`,

  // Lookbook (роботи)
  'images/lookbook/krop-z-feidom-blond.jpg': `${B}/image-a9590dcf-3ae0-4924-963a-f2ce8dc1880a.jpg`,
  'images/lookbook/dytiacha-stryzhka-1.jpg': `${A}/upload-67362d15-4d08-4a25-997f-22fda76c5a10.jpg`,
  'images/lookbook/podovzhena-stryzhka-1.jpg': `${A}/upload-779e21be-0c4a-4712-837a-278de3d69c4b.jpg`,
  'images/lookbook/feid-1.jpg': `${B}/image-81e4b3ef-a669-48ac-9a3a-a320cec9673f.jpg`,
  'images/lookbook/dytiacha-stryzhka-2.jpg': `${A}/upload-b47e8cad-0d1b-4cb3-8abc-352c2f9cb1ba.jpg`,
  'images/lookbook/krop-1.jpg': `${B}/image-2e9fdbd1-29a4-470e-8770-2bfa506b7460.jpg`,
  'images/lookbook/krop-2.jpg': `${A}/upload-7279b72a-cbcc-4a4d-8bb1-da1fd6be6f85.jpg`,
  'images/lookbook/kvif-1.jpg': `${A}/upload-ae1217ca-381e-4bef-8619-05ef001b4727.jpg`,
  'images/lookbook/klasychna-stryzhka-1.jpg': `${B}/image-6945364d-2909-4206-a6b2-1627e7252df6.jpg`,
  'images/lookbook/feid-2.jpg': `${B}/image-baa7e273-f953-43af-ae80-b77476b4475f.jpg`,

  // Барбери
  'images/barbers/nazar.png': `${B}/image-c7f6d173-5c6d-4a8d-96f8-a938c53946da.png`,
  'images/barbers/oleh.png': `${B}/image-02fc78f7-8e10-40ef-a744-a6c68fafb597.png`,
  'images/barbers/valentyn.png': `${B}/image-ed80ba10-6c07-471f-8e1c-524e6367b787.png`,
  'images/barbers/vitalii.png': `${B}/image-51789c2c-23f3-4902-8b48-adf76aa0bf56.png`,
  'images/barbers/oleksandr.png': `${B}/image-b12a0dd4-9170-4898-9ef7-f690474a53e2.png`,
  'images/barbers/svitlana.png': `${B}/image-81433f65-6ca2-4c93-b6cc-e03bf71d4ee2.png`,
  'images/barbers/anatolii.png': `${B}/image-2d800b2b-180c-4458-afa1-9e654487768a.png`,

};

const exists = (path) => access(path).then(() => true, () => false);

let ok = 0;
let skipped = 0;
const failed = [];

for (const [relPath, url] of Object.entries(files)) {
  const target = targetPath(relPath);
  if (!force && (await exists(target))) {
    skipped += 1;
    continue;
  }
  try {
    const response = await fetch(url, { redirect: 'follow' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const buffer = Buffer.from(await response.arrayBuffer());
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, buffer);
    ok += 1;
    console.log(`✓ ${relPath} (${Math.round(buffer.length / 1024)} KB)`);
  } catch (error) {
    failed.push(relPath);
    console.warn(`✗ ${relPath}: ${error.message}`);
  }
}

console.log(`\nГотово: завантажено ${ok}, пропущено ${skipped}, помилок ${failed.length}.`);
if (failed.length) process.exitCode = 1;
