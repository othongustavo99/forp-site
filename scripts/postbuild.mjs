import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const out = fileURLToPath(new URL('../dist/', import.meta.url));
mkdirSync(out, { recursive: true });
const routes = ['/', '/quem-somos/', '/servicos/', '/servicos-de-medicina-ocupacional/', '/servicos-de-engenharia-de-seguranca-do-trabalho/', '/capacitacao-de-profissionais-em-normas/', '/unidades/', '/contato/', '/privacidade/', '/duvidas-frequentes/', '/convenio-forp/'];
const production = process.env.PUBLICATION_MODE === 'production';
const raw = process.env.SITE_URL?.trim();

// Cloudflare Workers static assets support _headers placed inside dist.
const baseHeaders = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'none'; upgrade-insecure-requests
`;

if (production) {
  if (!raw) throw new Error('Falta SITE_URL na publicação definitiva.');
  const site = new URL(raw);
  if (!['www.forp.com.br', 'forp.com.br'].includes(site.hostname.toLowerCase())) {
    throw new Error('Produção permitida apenas no domínio oficial da FORP.');
  }
  if (site.protocol !== 'https:' || site.pathname !== '/' || site.search || site.hash) throw new Error('SITE_URL deve ser origem https válida.');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(path => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n')}\n</urlset>\n`;
  writeFileSync(join(out, 'sitemap.xml'), xml);
  writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', site)}\n`);
  writeFileSync(join(out, '_headers'), baseHeaders);
  console.log('MODO PRODUÇÃO — SEO emitido para', site.origin);
} else {
  writeFileSync(join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
  writeFileSync(join(out, '_headers'), `${baseHeaders}  X-Robots-Tag: noindex, nofollow\n`);
  console.log('MODO PRÉVIA — bloqueio de indexação configurado. Não afeta o site atual.');
}
