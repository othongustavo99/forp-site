/**
 * Cria versões WebP responsivas das fotos próprias da FORP.
 * Todos os resultados ficam locais; nunca altera o arquivo original.
 * Uso: npm run fotos:otimizar
 */
import sharp from 'sharp';
import { mkdir, readFile, writeFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const originalsIndex = join(root, 'src/data/downloadedPhotos.json');
const optimizedIndex = join(root, 'src/data/optimizedPhotos.json');
const targetDir = join(root, 'public/images/otimizadas');
const widths = [480, 960, 1600];
const quality = 78;

const readJSON = async (file) => JSON.parse(await readFile(file, 'utf8'));
const originalPhotos = await readJSON(originalsIndex);
const output = {};
await mkdir(targetDir, { recursive: true });
let optimizedCount = 0;
let skippedCount = 0;
let errorCount = 0;

for (const [id, relative] of Object.entries(originalPhotos)) {
  if (!/^[a-z0-9-]+$/.test(id) || !new RegExp(`^/images/originais/${id}\\.(?:jpg|png|webp|avif)$`).test(relative)) {
    console.error(`  ! ${id}: caminho inesperado, ignorado por segurança`);
    errorCount++;
    continue;
  }
  try {
    const original = join(root, 'public', relative.slice(1));
    const source = sharp(original, { failOn: 'error' }).rotate();
    const metadata = await source.metadata();
    const originalWidth = metadata.autoOrient?.width || metadata.width;
    const originalHeight = metadata.autoOrient?.height || metadata.height;
    if (!originalWidth || !originalHeight || originalWidth < 160 || originalHeight < 100) throw new Error('Foto com dimensões insuficientes');
    const candidates = [...new Set(widths.map(width => Math.min(width, originalWidth)))].sort((a,b) => a-b);
    const variants = [];
    for (const width of candidates) {
      const filename = `${id}-${width}.webp`;
      const destination = join(targetDir, filename);
      let needsUpdate = true;
      try {
        const [destInfo, sourceInfo] = await Promise.all([stat(destination), stat(original)]);
        needsUpdate = destInfo.size < 1024 || destInfo.mtimeMs < sourceInfo.mtimeMs;
      } catch { /* ainda não foi gerada */ }
      if (needsUpdate) {
        await sharp(original, { failOn: 'error' })
          .rotate()
          .resize({ width, withoutEnlargement: true })
          .webp({ quality, effort: 5 })
          .toFile(destination);
      }
      const info = await sharp(destination).metadata();
      variants.push({ src: `/images/otimizadas/${filename}`, width: info.width, height: info.height });
    }
    output[id] = { original: relative, width: originalWidth, height: originalHeight, variants };
    console.log(`  ✓ ${id}: ${originalWidth}×${originalHeight}px → ${variants.map(v=>v.width+'w').join(', ')}`);
    optimizedCount++;
  } catch (error) {
    console.error(`  ! ${id}: ${error.message}`);
    skippedCount++;
    errorCount++;
  }
}
await writeFile(optimizedIndex, JSON.stringify(output, null, 2) + '\n');
console.log(`\nOTIMIZAÇÃO DE FOTOS — ${optimizedCount} prontas, ${skippedCount} indisponíveis. Formatos WebP, qualidade ${quality}.`);
if (Object.keys(originalPhotos).length === 0) console.log('Nenhuma foto instalada. Rode npm run fotos:forp para obter as fotos ou copie a pasta originais da fase anterior.');
if (errorCount) process.exitCode = 1;
