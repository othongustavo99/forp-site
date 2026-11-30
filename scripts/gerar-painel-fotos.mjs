/** Página offline para revisar o acervo, sem rota pública no site final. */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = async p => JSON.parse(await readFile(join(root,p),'utf8'));
const [catalog, photos, optimized] = await Promise.all([
  read('scripts/fotos-forp-fontes.json'), read('src/data/downloadedPhotos.json'), read('src/data/optimizedPhotos.json')
]);
const escape = input => String(input).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const cards = catalog.map(entry => {
  const asset = optimized[entry.id]?.variants?.at(-1)?.src || photos[entry.id];
  return `<article>${asset ? `<img loading="lazy" alt="${escape(entry.context)}" src="../public${escape(asset)}">` : `<div class="placeholder">Aguardando foto</div>`}<div class="body"><b>${escape(entry.id)}</b><p>${escape(entry.context)}</p><small>${asset ? 'Arquivo local disponível' : 'Sem arquivo local; o site usa SVG de reserva'}</small></div></article>`;
}).join('\n');
const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>FORP | Revisão de fotografias</title><style>*,*:before,*:after{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:#f4f7f4;color:#153a26}header{padding:40px max(22px,5vw) 24px;background:#fff;border-bottom:1px solid #dfe9df}h1{margin:0 0 9px;font-size:clamp(1.8rem,4vw,2.9rem);letter-spacing:-.045em}p{line-height:1.55}header p{color:#58705f;max-width:850px}main{max-width:1320px;margin:auto;padding:30px 24px 60px;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:17px}article{overflow:hidden;border-radius:14px;background:#fff;border:1px solid #e0ebe1}article img, .placeholder{display:grid;place-items:center;object-fit:cover;width:100%;height:210px;background:#e4ede6;color:#6e8874}article .body{padding:19px}article b{font-size:.88rem}article p{font-size:.79rem;margin:7px 0 14px;color:#657d6b}article small{font-size:.7rem;color:#368157}</style></head><body><header><h1>Acervo de fotos da FORP</h1><p>Pré-visualização local para revisão com a empresa. Este painel NÃO é publicado no site. Para trocar a foto principal e seu enquadramento, edite <code>src/data/photoSelection.ts</code> e reinicie o Astro.</p></header><main>${cards}</main></body></html>`;
const dir = join(root,'material-para-aprovacao');
await mkdir(dir,{recursive:true});
const filename = join(dir,'PAINEL_FOTOS_FORP.html');
await writeFile(filename,html);
console.log(`PAINEL GERADO — ${filename}`);
console.log('Abra o arquivo HTML diretamente no navegador. Ele usa apenas imagens locais.');
