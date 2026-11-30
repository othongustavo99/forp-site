import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const publicDir = join(root, 'public');
const routes = ['/', '/quem-somos/', '/servicos/', '/servicos-de-medicina-ocupacional/', '/servicos-de-engenharia-de-seguranca-do-trabalho/', '/capacitacao-de-profissionais-em-normas/', '/unidades/', '/contato/', '/privacidade/', '/duvidas-frequentes/', '/convenio-forp/'];
const production = process.env.PUBLICATION_MODE === 'production';
let issues = [];
const check = (ok, message) => { if (!ok) issues.push(message); };
const read = path => readFileSync(path, 'utf8');
const pagePath = route => join(dist, route.replace(/^\//, ''), 'index.html');

check(existsSync(dist), 'Pasta dist não existe: execute npm run build antes.');
if (existsSync(dist)) {
  for (const route of routes) {
    const file = pagePath(route);
    if (!existsSync(file)) { issues.push(`Página não gerada: ${route}`); continue; }
    const html = read(file);
    check(html.includes('lang="pt-BR"'), `Falta atributo lang na página ${route}`);
    check(/<meta name="description"/.test(html), `Falta description na página ${route}`);
    check(html.includes('Pular para conteúdo'), `Falta atalho de navegação na página ${route}`);
    check(!/static\.wixstatic\.com|images\.unsplash\.com|cdn\.instagram\.com/.test(html), `Recurso visual de terceiro encontrado na página ${route}`);
    check(html.includes('forp-whatsapp-dialog'), `Seletor global de WhatsApp ausente em ${route}`);
    check(html.includes('mobile-actions'), `Ações fixas mobile não encontradas: ${route}`);
    if (!production) check(/name="robots" content="noindex, nofollow"/.test(html), `Prévia pode ser indexada: ${route}`);
    if (production) {
      check(/rel="canonical"/.test(html), `Canonical ausente em produção: ${route}`);
      check(/name="robots" content="index, follow/.test(html), `Robots incorreto em produção: ${route}`);
    }
    // Verifica destinos internos de links e imagens. Anchors internos não precisam de arquivo.
    for (const m of html.matchAll(/(?:href|src)="(\/(?!\/)[^"#?]*)/g)) {
      let local = m[1];
      if (local === '/') continue;
      const fileDest = join(dist, local.slice(1));
      check(existsSync(fileDest) || existsSync(join(fileDest, 'index.html')), `Link ou recurso local quebrado em ${route}: ${local}`);
    }
  }
  const servicesIndex = read(pagePath('/servicos/'));
  check(servicesIndex.includes('data-service-explorer'), 'Catálogo pesquisável não encontrado.');
  const home = read(pagePath('/'));
  check(home.includes('quick-services-items') && home.includes('href="/servicos/#catalogo"'), 'Acesso rápido ou link ao catálogo ausente.');
  check(home.includes('unit-preview-wa'), 'CTA contextual das unidades ausente na página inicial.');
  check(servicesIndex.includes('id="service-search"'), 'Campo de busca ausente do catálogo.');
  const servicePages = ['/servicos-de-medicina-ocupacional/', '/servicos-de-engenharia-de-seguranca-do-trabalho/', '/capacitacao-de-profissionais-em-normas/'];
  for (const route of servicePages) {
    const html = read(pagePath(route));
    check(html.includes('service-detail-action'), `CTA de serviço ausente: ${route}`);
    check(html.includes('id="servico-'), `Âncoras de serviço ausentes: ${route}`);
  }
  const faqHtml = read(pagePath('/duvidas-frequentes/'));
  check(faqHtml.includes('faq-item') && faqHtml.includes('Dúvidas frequentes'), 'Página de FAQ sem perguntas.');
  const convenio = read(pagePath('/convenio-forp/'));
  check(convenio.includes('Conveniado FORP') && convenio.includes('Conveniado%20FORP'), 'Página de convênio sem apresentação ou CTA contextual.');
  check(home.includes('convenio-highlight') && home.includes('https://www.instagram.com/forpsaudeeseguranca/'), 'Apresentação do convênio ou link oficial do Instagram ausente da página inicial.');
  const contacts = existsSync(pagePath('/contato/')) ? read(pagePath('/contato/')) : '';
  check(contacts.includes('data-contact-wa'), 'Central de WhatsApp sem suporte a contexto de serviço');
  check(contacts.includes('id="cambui"') && contacts.includes('id="braganca"'), 'Contato sem âncoras individuais das unidades.');
  for (const city of ['Cambuí', 'Camanducaia', 'Monte Verde', 'Joanópolis', 'Bragança Paulista']) {
    check(contacts.includes(city), `Unidade ausente na central de WhatsApp: ${city}`);
  }
  for (const num of ['5535988850459', '5511914622444', '5511999903346']) {
    check(contacts.includes(num), `WhatsApp ausente na página de contato: ${num}`);
  }
  const robots = join(dist, 'robots.txt');
  check(existsSync(robots), 'robots.txt não gerado');
  if (existsSync(robots)) check(read(robots).includes(production ? 'Allow: /' : 'Disallow: /'), 'robots.txt não corresponde ao modo de publicação');
  const headers = join(dist, '_headers');
  check(existsSync(headers), '_headers do Cloudflare não gerado');
  if (existsSync(headers) && !production) check(read(headers).includes('X-Robots-Tag: noindex, nofollow'), 'Falta cabeçalho anti-indexação da prévia');
  check(existsSync(join(dist, 'sitemap.xml')) === production, 'Sitemap deve existir apenas em produção.');
}
const mediaFiles = ['forp-hero.svg','forp-institucional.svg','forp-medicina.svg','forp-engenharia.svg','forp-capacitacao.svg'];
for (const filename of mediaFiles) {
  const asset = join(publicDir, 'images', filename);
  check(existsSync(asset), `Ilustração local não encontrada: ${filename}`);
  if (existsSync(asset)) check(/<svg[\s>]/.test(read(asset)), `SVG inválido ou incompleto: ${filename}`);
}

const optimizedPhotos = JSON.parse(read(join(root, 'src/data/optimizedPhotos.json')));
for (const [name, info] of Object.entries(optimizedPhotos)) {
  for (const variant of info.variants || []) {
    check(existsSync(join(dist, variant.src.slice(1))), `Foto WebP não exportada: ${name} / ${variant.src}`);
  }
}
const importedPhotos = JSON.parse(read(join(root, 'src/data/downloadedPhotos.json')));
for (const [name, path] of Object.entries(importedPhotos)) {
  check(existsSync(join(dist, path.replace(/^\//, ''))), `Foto não exportada em produção: ${name}`);
}

if (issues.length) {
  console.error(`AUDITORIA FALHOU (${issues.length} pontos):\n- ${issues.join('\n- ')}`);
  process.exitCode = 1;
} else {
  console.log(`AUDITORIA OK — ${routes.length} rotas + catálogo de serviços + ${Object.keys(importedPhotos).length} fotos originais / ${Object.keys(optimizedPhotos).length} responsivas + 5 ilustrações + 5 localidades e 3 números. Modo: ${production ? 'PRODUÇÃO' : 'PRÉVIA'}.`);
}
