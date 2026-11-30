/**
 * Reconhece fotos transferidas de outra fase, sem precisar acessar o Wix.
 * Uso após copiar a pasta public/images/originais/: npm run fotos:reindexar
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const dir = join(root, 'public/images/originais');
const sources = JSON.parse(await readFile(join(root,'scripts/fotos-forp-fontes.json'),'utf8'));
const indexPath = join(root,'src/data/downloadedPhotos.json');
await mkdir(dir,{recursive:true});
let found=0;
const index={};
const isImage = bytes => {
  if(bytes[0]===0xff && bytes[1]===0xd8 && bytes[2]===0xff) return '.jpg';
  if(bytes[0]===0x89 && bytes[1]===0x50 && bytes[2]===0x4e && bytes[3]===0x47) return '.png';
  if(bytes[0]===0x52 && bytes[1]===0x49 && bytes[2]===0x46 && bytes[3]===0x46 && bytes.toString('ascii',8,12)==='WEBP') return '.webp';
  if(bytes.toString('ascii',4,12).includes('ftypavif')) return '.avif';
  return null;
};
for(const photo of sources) {
  for(const ext of ['.jpg','.png','.webp','.avif']) {
    try {
      const bytes=await readFile(join(dir,photo.id+ext));
      if(bytes.length>1024 && isImage(bytes)===ext){
        index[photo.id]=`/images/originais/${photo.id}${ext}`;
        found++;
        break;
      }
    } catch { /* ausente */ }
  }
}
await writeFile(indexPath,JSON.stringify(index,null,2)+'\n');
console.log(`REINDEXAÇÃO OK — ${found}/${sources.length} fotos locais reconhecidas. Não acessou a internet.`);
if(!found) console.log('Copie a pasta public/images/originais da Fase 7 ou use npm run fotos:forp para buscar as imagens disponíveis.');
