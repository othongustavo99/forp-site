import { defineConfig } from 'astro/config';

/**
 * A prévia é NÃO indexável por padrão. Só a publicação definitiva libera
 * meta-canonical/sitemap/indexação. Nunca use este modo no domínio temporário.
 * PowerShell (somente no domínio final):
 * $env:PUBLICATION_MODE='production'; $env:SITE_URL='https://www.forp.com.br'; npm run build
 */
const production = process.env.PUBLICATION_MODE === 'production';
const raw = process.env.SITE_URL?.trim();
let site;
if (production) {
  if (!raw) throw new Error('PUBLICATION_MODE=production requer SITE_URL=https://DOMINIO-OFICIAL');
  const url = new URL(raw);
  if (url.protocol !== 'https:' || !url.hostname || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_URL deve ser uma origem HTTPS sem caminho, query ou hash.');
  }
  if (!['www.forp.com.br', 'forp.com.br'].includes(url.hostname.toLowerCase())) {
    throw new Error('O modo produção só pode ser usado no domínio oficial da FORP. Use modo PRÉVIA em endereços temporários.');
  }
  site = url.origin;
}

export default defineConfig({
  output: 'static',
  build: { format: 'directory' },
  trailingSlash: 'always',
  ...(site ? { site } : {}),
});
