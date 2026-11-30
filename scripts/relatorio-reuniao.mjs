/**
 * Checklist de apresentação, sem acesso à rede e sem necessidade de contas externas.
 * Este resumo não substitui aprovação técnica/jurídica e não altera o domínio.
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const readJSON = path => JSON.parse(readFileSync(join(root, path), 'utf8'));
const sources = readJSON('scripts/fotos-forp-fontes.json');
const photos = readJSON('src/data/downloadedPhotos.json');
const optimized = readJSON('src/data/optimizedPhotos.json');
const brand = readJSON('src/data/brandManifest.json');
const isLocalFile = path => typeof path === 'string' && path.startsWith('/images/') && existsSync(join(root,'public',path.slice(1)));
const installedPhotos = sources.filter(s => isLocalFile(photos[s.id]));
const resizedPhotos = sources.filter(s => Array.isArray(optimized[s.id]?.variants) && optimized[s.id].variants.length > 0);
const brandReady = brand.src === '/images/marca/forp-logo-oficial.png' && isLocalFile(brand.src) && statSync(join(root,'public',brand.src.slice(1))).size > 3000;
const contactPage = join(root, 'dist/contato/index.html');
const cssPresent = existsSync(join(root,'src/styles/phase12.css'));
const pageReady = existsSync(contactPage) && existsSync(join(root,'dist/index.html'));

console.log('\n================================================');
console.log('FORP  |  CHECKLIST DA REUNIÃO — FASE 12');
console.log('================================================');
console.log(`${pageReady ? 'OK' : 'PENDENTE'}  Build das páginas principais`);
console.log(`${cssPresent ? 'OK' : 'PENDENTE'}  Refinamentos da Fase 12`);
console.log(`${brandReady ? 'OK' : 'PENDENTE'}  Logotipo oficial local (reserva SVG disponível)`);
console.log(`INFO  Fotografias originais: ${installedPhotos.length}/${sources.length} instaladas`);
console.log(`INFO  Imagens com versão responsiva: ${resizedPhotos.length}/${sources.length}`);
console.log('INFO  11 páginas / 30 serviços / 5 localidades / 3 números');
console.log('INFO  Central para QR único: /contato/');
console.log('INFO  Nenhuma publicação ou mudança de DNS é realizada.');
if (!brandReady) console.log('AÇÃO  Confirmar logo oficial com a FORP; alternativa: npm run marca:forp');
if (installedPhotos.length < sources.length) console.log('AÇÃO  Se necessário: npm run fotos:forp (ou importar acervo das fases anteriores).');
console.log('\nDEMONSTRAR');
console.log('1. Home e visual desktop');
console.log('2. Busca por PCMSO, PGR e NR 35 em /servicos/');
console.log('3. Serviço → contato com assunto → escolha da unidade');
console.log('4. Seleção de WhatsApp por unidade + atalho de endereço');
console.log('5. Navegação no celular pela mesma rede Wi-Fi');
console.log('6. Galeria de fotografias originais (se disponíveis)');
console.log('\nPENDÊNCIAS DE APROVAÇÃO COM A EMPRESA');
console.log('- Serviços, fotos, logo, missão, visão, valores e Convênio FORP');
console.log('- Endereços e números de atendimento de cada localidade');
console.log('- Política de privacidade e dados oficiais do controlador');
console.log('- Autorização de publicação e acesso aos registros DNS de e-mail');
console.log('\nCOMANDOS: npm run apresentar | npm run rede');
console.log('================================================\n');
