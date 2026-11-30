/**
 * Auditoria HTML pós-build: links internos, fragmentos, títulos e recursos locais.
 * Não acessa a rede e não modifica o site. Compatível com modo prévia e produção.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const paths = ['/', '/quem-somos/', '/servicos/', '/servicos-de-medicina-ocupacional/', '/servicos-de-engenharia-de-seguranca-do-trabalho/', '/capacitacao-de-profissionais-em-normas/', '/unidades/', '/contato/', '/privacidade/', '/duvidas-frequentes/', '/convenio-forp/'];
const problems = [];
const check = (condition, message) => { if (!condition) problems.push(message); };
const read = route => {
  const file = join(dist, route.replace(/^\//, ''), 'index.html');
  if (!existsSync(file)) { problems.push(`HTML ausente: ${route}`); return ''; }
  return readFileSync(file, 'utf8');
};
const pages = new Map(paths.map(route => [route, read(route)]));
const ids = new Map();
for (const [route, html] of pages) {
  if (!html) continue;
  const h1 = [...html.matchAll(/<h1(?:\s|>)/gi)].length;
  check(h1 === 1, `Esperado 1 H1 em ${route}; encontrado ${h1}`);
  const foundIds = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  const repeats = foundIds.filter((id, i) => foundIds.indexOf(id) !== i);
  check(repeats.length === 0, `IDs duplicados em ${route}: ${[...new Set(repeats)].join(', ')}`);
  ids.set(route, new Set(foundIds));
  check(html.includes('id="principal"'), `Navegação acessível sem main em ${route}`);
  check(html.includes('id="forp-whatsapp-dialog"'), `Seletor WhatsApp ausente em ${route}`);
  check(html.includes('data-open-whatsapp'), `Falta acionador de WhatsApp em ${route}`);
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    check(/\balt="[^"]*"/.test(m[0]), `Imagem sem atributo alt em ${route}`);
  }
}
let links = 0;
let fragments = 0;
for (const [route, html] of pages) {
  for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>/gi)) {
    const href = m[1].replace(/&amp;/g, '&');
    if (!href || /^(https?:|mailto:|tel:|data:|\/\/)/i.test(href)) continue;
    if (!href.startsWith('/') && !href.startsWith('#') && !href.startsWith('?')) continue;
    let parsed;
    try { parsed = new URL(href, `https://localhost${route}`); }
    catch { problems.push(`Link inválido em ${route}: ${href}`); continue; }
    const destination = parsed.pathname;
    if (!paths.includes(destination)) {
      const file = join(dist, destination.replace(/^\//, ''));
      check(existsSync(file), `Link não aponta para uma página/recurso existente: ${route} -> ${href}`);
      continue;
    }
    links++;
    if (parsed.hash.length > 1) {
      fragments++;
      let anchor;
      try { anchor = decodeURIComponent(parsed.hash.slice(1)); }
      catch { problems.push(`Fragmento inválido em ${route}: ${href}`); continue; }
      check(ids.get(destination)?.has(anchor), `Âncora inexistente: ${route} -> ${href}`);
    }
  }
}
// Garantias do fluxo mais importante: QR único / central, assunto e unidade.
const contact = pages.get('/contato/') || '';
check(contact.includes('data-contact-wa'), 'Central de contato sem links WhatsApp por localidade');
for (const [route, html] of pages) {
  const fallback = /<a\b[^>]*href="\/contato\/"[^>]*data-open-whatsapp/g;
  check([...html.matchAll(fallback)].length >= 2, `Botões de WhatsApp sem fallback HTML em ${route}`);
  check([...html.matchAll(/class="dialog-unit-address"/g)].length === 5, `Endereços no seletor WhatsApp incompletos em ${route}`);
}

for (const id of ['cambui', 'camanducaia', 'monte-verde', 'joanopolis', 'braganca']) {
  check(ids.get('/contato/')?.has(id), `Unidade sem âncora de contato: ${id}`);
}
const home = pages.get('/') || '';
check(home.includes('href="/contato/"'), 'Página inicial sem acesso direto à central de contato');
const services = pages.get('/servicos/') || '';
check(services.includes('data-service-explorer'), 'Catálogo interativo não encontrado');
if (problems.length) {
  console.error(`AUDITORIA DE EXPERIÊNCIA FALHOU (${problems.length}):\n- ${problems.join('\n- ')}`);
  process.exitCode = 1;
} else {
  console.log(`EXPERIÊNCIA OK — ${pages.size} páginas, ${links} links locais e ${fragments} âncoras verificados, títulos e WhatsApp preservados.`);
}
