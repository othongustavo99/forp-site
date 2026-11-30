/**
 * Auditoria de conteúdo público e acessos de contato (somente HTML compilado).
 * Não modifica DNS, e-mails nem arquivos da FORP.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const routes = ['/', '/quem-somos/', '/servicos/', '/servicos-de-medicina-ocupacional/', '/servicos-de-engenharia-de-seguranca-do-trabalho/', '/capacitacao-de-profissionais-em-normas/', '/unidades/', '/contato/', '/privacidade/', '/duvidas-frequentes/', '/convenio-forp/'];
const errors = [];
const check = (cond, message) => { if (!cond) errors.push(message); };
const page = (route) => {
  const filename = join(dist, route.slice(1), 'index.html');
  if (!existsSync(filename)) { errors.push(`Rota não compilada: ${route}`); return ''; }
  return readFileSync(filename, 'utf8');
};
const pages = new Map(routes.map(route => [route, page(route)]));
for (const [route, html] of pages) {
  if (!html) continue;
  check((html.match(/<h1(?:\s|>)/gi) || []).length === 1, `Título principal incorreto: ${route}`);
  check(/<meta name="description" content="[^"]+"/.test(html), `Descrição SEO ausente: ${route}`);
  check(html.includes('forp-whatsapp-dialog') && html.includes('/contato/'), `Acesso ao WhatsApp ausente: ${route}`);
  check(!/versão inicial preparada|site em construção|fotos de exemplo|página provisória/iu.test(html), `Texto de rascunho encontrado: ${route}`);
}
const contact = pages.get('/contato/') || '';
const units = pages.get('/unidades/') || '';
const expected = ['5535988850459','5511914622444','5511999903346'];
for (const phone of expected) {
  check(contact.includes(`tel:+${phone}`), `Contato não permite ligação para ${phone}`);
  check(units.includes(`tel:+${phone}`), `Unidades não permitem ligação para ${phone}`);
  check(contact.includes(`wa.me/${phone}`), `Contato sem WhatsApp ${phone}`);
}
check((contact.match(/class="contact-call"/g) || []).length === 5, 'A central precisa mostrar cinco ações de ligação.');
check((units.match(/class="unit-card"/g) || []).length === 5, 'A página precisa listar cinco cartões de unidades.');
const privacy = pages.get('/privacidade/') || '';
check(privacy.includes('Última atualização: novembro de 2026.'), 'Página de privacidade não foi revisada.');
check(!privacy.includes('Antes da publicação'), 'Página pública exibe instrução de bastidores.');
if (errors.length) {
  console.error(`APROVAÇÃO — ${errors.length} pendência(s):\n- ${errors.join('\n- ')}`);
  process.exitCode = 1;
} else {
  console.log(`APROVAÇÃO TÉCNICA OK — ${pages.size} páginas; cinco unidades com WhatsApp e ligação. Conteúdo sem rascunhos detectáveis.`);
  console.log('Ainda é necessária revisão humana de fotos, dados e autorização da FORP antes da publicação.');
}
