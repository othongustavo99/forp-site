/** Estado offline do acervo, sem alterar arquivos. */
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = async p => JSON.parse(await readFile(join(root,p),'utf8'));
const [catalog, originals, optimized] = await Promise.all([
  read('scripts/fotos-forp-fontes.json'), read('src/data/downloadedPhotos.json'), read('src/data/optimizedPhotos.json')
]);
let missing = 0, originalsCount = 0, variantsCount = 0, optimizedBytes = 0;
console.log('\nFOTOS FORP — acervo local\n');
for (const photo of catalog) {
  const original = originals[photo.id];
  const variants = optimized[photo.id]?.variants ?? [];
  if(!original) missing++; else originalsCount++;
  for (const item of variants) {
    variantsCount++;
    try { optimizedBytes += (await stat(join(root,'public',item.src.slice(1)))).size; } catch { /* detectado no verify */ }
  }
  const status = variants.length ? `${variants.length} versões WebP` : original ? 'original sem otimização' : 'pendente (SVG de reserva)';
  console.log(`  ${photo.id.padEnd(22)} ${status}`);
}
console.log(`\n${originalsCount}/${catalog.length} fotos instaladas · ${variantsCount} versões responsivas · ${(optimizedBytes/1048576).toFixed(2)} MB otimizados · ${missing} pendentes`);
