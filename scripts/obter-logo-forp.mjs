/** Download opcional da marca presente no site público da FORP. Não altera o site atual. */
import sharp from 'sharp';
import { mkdir, stat, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const folder = join(root,'public','images','marca');
const file = join(folder,'forp-logo-oficial.png');
const manifestFile = join(root,'src','data','brandManifest.json');
const source = 'https://static.wixstatic.com/media/960b70_f9ec9424097f4a6daf2054d9f2dfd459~mv2.png';
await mkdir(folder,{recursive:true});
async function register() {
  const metadata = await sharp(file).metadata();
  if (!metadata.width || !metadata.height || metadata.width < 100 || metadata.height < 100) throw new Error('Logo inválido ou muito pequeno.');
  const manifest = {src:'/images/marca/forp-logo-oficial.png',width:metadata.width,height:metadata.height,source:'Site institucional da FORP (Wix)'};
  await writeFile(manifestFile,JSON.stringify(manifest,null,2)+'\n');
  console.log(`MARCA OFICIAL: pronta (${metadata.width} × ${metadata.height}) em public/images/marca/`);
  if (metadata.width/metadata.height < 1.65) console.log('Marca mais vertical: o cabeçalho mantém a versão horizontal legível; a marca original aparece na página Quem somos e no rodapé.');
}
try {
  const stats = await stat(file);
  if (stats.size > 3_000) { await register(); process.exit(0); }
} catch { /* primeira obtenção */ }
const controller = new AbortController();
const timeout = setTimeout(()=>controller.abort(),20000);
try {
  const response = await fetch(source,{signal:controller.signal,headers:{'User-Agent':'Mozilla/5.0','Accept':'image/png,image/jpeg,*/*;q=0.7'}});
  if(!response.ok) throw new Error(`HTTP ${response.status}`);
  const arr = Buffer.from(await response.arrayBuffer());
  if(arr.length < 3_000 || arr.length > 12_000_000) throw new Error('Arquivo ausente ou grande demais.');
  const meta = await sharp(arr).metadata();
  if(!meta.width || !meta.height || meta.width < 200 || meta.height < 200) throw new Error('Imagem original inválida.');
  // Recorte só das margens uniformes; não redesenha nem modifica os elementos da identidade.
  const logo = await sharp(arr).rotate().trim({background:'#ffffff',threshold:11}).resize({width:900,height:640,fit:'inside',withoutEnlargement:true}).png({compressionLevel:9}).toBuffer();
  await sharp(logo).metadata();
  await writeFile(file,logo);
  await register();
} catch(error) {
  console.error(`Não foi possível recuperar a marca original: ${error.message}`);
  console.error('O site continua com o SVG de reserva. Opcionalmente, peça a marca em PNG à FORP.');
  process.exitCode=1;
} finally {clearTimeout(timeout);}
