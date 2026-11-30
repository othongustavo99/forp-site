/**
 * Relatório visual para a reunião FORP. Sem internet, sem publicação e sem DNS.
 * É deliberadamente informativo: os materiais ausentes não impedem a prévia local.
 */
import { readFileSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const parse = path => JSON.parse(readFileSync(join(root, path), 'utf8'));
const photos = parse('src/data/downloadedPhotos.json');
const optimized = parse('src/data/optimizedPhotos.json');
const brand = parse('src/data/brandManifest.json');
const sources = parse('scripts/fotos-forp-fontes.json');
const select = readFileSync(join(root, 'src/data/photoSelection.ts'), 'utf8');
const local = src => typeof src === 'string' && src.startsWith('/images/') && existsSync(join(root,'public',src.slice(1))) && statSync(join(root,'public',src.slice(1))).isFile();
const present = sources.filter(x => local(photos[x.id]));
const variants = sources.filter(x => optimized[x.id]?.original === photos[x.id] && (optimized[x.id]?.variants || []).some(v => local(v.src)));
const brandReady = brand.src === '/images/marca/forp-logo-oficial.png' && local(brand.src) && statSync(join(root,'public',brand.src.slice(1))).size > 3000;
const selected = [...select.matchAll(/(?:hero|facade|clinic|engineering|health|training):\s*\{\s*id:\s*'([^']+)'/g)].map(x=>x[1]);
const slotsReady = selected.filter(id => local(photos[id]));
const groups = ['cambui','monte-verde','braganca'];
const groupsCount = groups.map(group => [group, present.filter(x => x.id.startsWith(group+'-')).length]);
const usable = ['/', '/quem-somos/', '/servicos/', '/contato/', '/unidades/'];
const pageCheck = usable.every(route => existsSync(join(root, 'src/pages', route, 'index.astro')));
const summary = [
  '# FORP — Relatório de revisão visual (Fase 13)',
  '',
  'Relatório produzido automaticamente a partir dos **arquivos presentes nesta cópia do projeto**. Não constitui aprovação da FORP, teste visual manual nem autorização para publicar.',
  '',
  `- Logotipo original: **${brandReady ? 'disponível localmente' : 'pendente (SVG de reserva em uso)' }**.`,
  `- Fotografias originais locais: **${present.length}/${sources.length}**.`,
  `- Fotografias com versões responsivas disponíveis: **${variants.length}/${sources.length}**.`,
  `- Posições de destaque com foto real: **${slotsReady.length}/${selected.length}**.`,
  `- Páginas principais presentes no código: **${pageCheck ? 'sim' : 'verificar'}**.`,
  ...groupsCount.map(([g,n])=>`- Acervo da unidade ${g.replaceAll('-',' ')}: ${n} foto(s).`),
  '',
  '## Verificar pessoalmente no notebook e celular',
  '',
  '- [ ] Home: capa, legibilidade dos textos, corte da fotografia e botões.',
  '- [ ] Especialidades: imagens, alinhamento e navegação até cada serviço.',
  '- [ ] Unidades: apenas fotografias da unidade correta; endereço e números confirmados.',
  '- [ ] Galeria: zoom, deslizar, fechar e retorno do foco.',
  '- [ ] WhatsApp: seleção da localidade e mensagem contextual.',
  '- [ ] Textos e informações institucionais aprovados pelo responsável da FORP.',
  '- [ ] Política de privacidade e informações oficiais revisadas antes da publicação.',
  '',
  '## Se faltarem fotografias',
  '',
  'Copie `public/images/originais/` da fase anterior e execute `npm run fotos:reindexar`.',
  'Se precisar tentar novamente pela hospedagem atual, execute `npm run fotos:forp`.',
  'Se a marca oficial ainda não estiver localmente disponível, execute `npm run marca:forp`.',
  'As ilustrações de reserva continuam funcionando, mas não substituem a aprovação do material institucional.',
  '',
  '## Publicação',
  '',
  'A apresentação será apenas pelo `localhost`. Nenhuma hospedagem, alteração de domínio ou DNS é realizada por este comando.',
  'A futura publicação deve ocorrer no domínio oficial da FORP, com preservação prévia de MX, SPF, DKIM, DMARC e demais registros do webmail.',
  ''
].join('\n');
const file = join(root, 'RELATORIO_VISUAL_FORP.md');
writeFileSync(file,summary,'utf8');
console.log('REVISÃO VISUAL — FASE 13');
console.log(`Marca oficial: ${brandReady ? 'OK' : 'PENDENTE (SVG de reserva)'}`);
console.log(`Fotos: ${present.length}/${sources.length} | responsivas: ${variants.length}/${sources.length} | destaques reais: ${slotsReady.length}/${selected.length}`);
console.log(`Relatório atualizado: RELATORIO_VISUAL_FORP.md`);
console.log('Nenhum arquivo público, domínio ou webmail foi alterado.');
