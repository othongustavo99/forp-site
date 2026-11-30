/**
 * FORP — cópia local de imagens que já são exibidas no site institucional.
 * Execute em um computador com acesso à internet: npm run fotos:forp
 * Não modifica o domínio, DNS, hospedagem ou webmail.
 * Somente URLs públicas de mídia da FORP; sem scraping de dados pessoais.
 */
import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const folder = join(root, 'public', 'images', 'originais');
const pathIndex = join(root, 'src', 'data', 'downloadedPhotos.json');
const records = JSON.parse(await readFile(new URL('./fotos-forp-fontes.json', import.meta.url),'utf8'));
await mkdir(folder, { recursive:true });
const index = JSON.parse(await readFile(pathIndex,'utf8'));
let ok = 0, reused = 0, fail = 0;
const isImage = bytes => {
 if (bytes[0]===0xff && bytes[1]===0xd8 && bytes[2]===0xff) return '.jpg';
 if (bytes[0]===0x89 && bytes[1]===0x50 && bytes[2]===0x4e && bytes[3]===0x47) return '.png';
 if (bytes[0]===0x52 && bytes[1]===0x49 && bytes[2]===0x46 && bytes[3]===0x46 && String.fromCharCode(...bytes.slice(8,12))==='WEBP') return '.webp';
 if (String.fromCharCode(...bytes.slice(4,12)).includes('ftypavif')) return '.avif';
 return null;
};
async function download(asset) {
  // Ao atualizar uma fase, a pasta originais pode ter sido preservada, enquanto
  // o JSON veio vazio no novo ZIP. Reconhecemos as fotos locais sem baixá-las novamente.
  for (const ext of ['.jpg','.png','.webp','.avif']) {
    try {
      const bytes = new Uint8Array(await readFile(join(folder, `${asset.id}${ext}`)));
      if (bytes.length > 1024 && isImage(bytes) === ext) {
        index[asset.id] = `/images/originais/${asset.id}${ext}`;
        reused++;
        return;
      }
    } catch { /* arquivo não existe */ }
  }
  delete index[asset.id];
  for (let attempt=0; attempt<2; attempt++) {
   try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 19000);
    let response;
    try { response = await fetch(asset.url, { signal:controller.signal, headers:{'Accept':'image/avif,image/webp,image/png,image/jpeg,*/*;q=0.8','User-Agent':'Mozilla/5.0 (compatible; FORP-site-migration/1.0)'} }); }
    finally { clearTimeout(timeout); }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const length = Number(response.headers.get('content-length') || 0);
    if (length > 18_000_000) throw new Error('Arquivo maior que 18 MB');
    const bytes = new Uint8Array(await response.arrayBuffer());
    const ext = isImage(bytes);
    if (!ext || bytes.length<1024 || bytes.length>18_000_000) throw new Error('Resposta não parece imagem válida');
    const name = `${asset.id}${ext}`;
    const target = join(folder,name);
    await writeFile(target+'.partial',bytes);
    await rename(target+'.partial',target);
    index[asset.id] = `/images/originais/${name}`;
    await writeFile(pathIndex,JSON.stringify(index,null,2)+'\n');
    console.log(`  ✓ ${asset.id} (${(bytes.length/1024).toFixed(0)} KB)`);
    ok++; return;
   } catch (error) {
    if(attempt===1) { console.log(`  ! ${asset.id}: ${error.message}`); fail++; }
   }
  }
}
// Limite conservador de conexões para não sobrecarregar o domínio de origem.
const remaining = [...records];
const workers = Array.from({ length:3 }, async () => {
 while (remaining.length) await download(remaining.shift());
});
await Promise.all(workers);
await writeFile(pathIndex,JSON.stringify(index,null,2)+'\n');
console.log(`\nFotos da FORP: ${ok} baixadas, ${reused} já existentes, ${fail} indisponíveis. Total no projeto: ${Object.keys(index).length}/${records.length}.`);
if (fail) console.log('As fotos indisponíveis continuam com ilustrações de reserva; rode o comando novamente quando necessário.');
if (!Object.keys(index).length) console.log('Não foi possível baixar nenhuma foto nesta rede. Verifique a internet, o firewall ou peça os arquivos originais à FORP.');
