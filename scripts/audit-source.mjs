/** Checagem rápida de integridade antes da compilação (sem dependências externas). */
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = (name) => readFileSync(join(root, name), 'utf8');
const must = (condition, message) => { if (!condition) errors.push(message); };
const errors = [];
const routes = ['/', '/quem-somos/', '/servicos/', '/contato/', '/unidades/', '/privacidade/', '/duvidas-frequentes/', '/convenio-forp/', '/servicos-de-medicina-ocupacional/', '/servicos-de-engenharia-de-seguranca-do-trabalho/', '/capacitacao-de-profissionais-em-normas/'];
for (const route of routes) must(existsSync(join(root, 'src/pages', route, 'index.astro')), `Página ausente: ${route}`);
const services = read('src/data/services.ts');
const index = read('src/pages/servicos/index.astro');
const explorer = read('src/components/ServiceExplorer.astro');
const servicePage = read('src/components/ServicePage.astro');
const contact = read('src/pages/contato/index.astro');
const chooser = read('src/components/WhatsAppChooser.astro');
const faqData = read('src/data/faqs.ts');
const home = read('src/pages/index.astro');
const mobile = read('src/components/MobileActions.astro');
const quick = read('src/components/QuickServiceLinks.astro');
const layout = read('src/layouts/BaseLayout.astro');
const faqComponent = read('src/components/FaqSection.astro');
must(faqData.match(/question:/g)?.length >= 7, 'Esperadas pelo menos 7 dúvidas frequentes.');
must(faqComponent.includes('<details') && faqComponent.includes('<summary'), 'FAQ precisa ter expansão nativa e acessível.');
must(existsSync(join(root, 'src/components/ConvenioForpSection.astro')), 'Seção de convênio ausente.');
const data = read('src/data/site.ts');
const matches = [...services.matchAll(/\{\s*name:\s*'[^']+'/g)];
must(matches.length >= 30, `O catálogo tem somente ${matches.length} serviços; esperado pelo menos 30.`);
must(index.includes('<ServiceExplorer/>'), 'Catálogo ausente da página de serviços.');
must(home.includes('<QuickServiceLinks/>') && quick.includes('serviceAnchor('), 'Acesso rápido aos serviços não foi integrado.');
must(home.includes('<ConvenioForpSection/>'), 'Seção de convênio ausente da página inicial.');
must(home.includes('href="/servicos/#catalogo"') && home.includes('unit-preview-wa'), 'Links de catálogo e unidades da página inicial incompletos.');
must(mobile.includes('href="/servicos/#catalogo"') && mobile.includes('data-open-whatsapp') && mobile.includes('aria-controls="forp-whatsapp-dialog"') && layout.includes('<MobileActions/>'), 'Barra mobile ausente ou incompleta.');
must(contact.includes('id={unit.id}') && contact.includes('id="atendimento"'), 'Contatos sem âncoras por unidade.');
must(explorer.includes('data-service-explorer') && explorer.includes('data-service-entry'), 'Catálogo sem controles de pesquisa.');
must(explorer.includes('serviceAnchor(name)') && servicePage.includes('id={serviceAnchor(s.name)}'), 'Links de serviço não apontam para âncoras de detalhes.');
must(servicePage.includes('encodeURIComponent(s.name)') && contact.includes('data-contact-wa'), 'A comunicação de assunto para o WhatsApp não está completa.');
must(contact.includes('allowedTopics.has(subject)') && contact.includes('[data-whatsapp-city]') && chooser.includes('data-whatsapp-city'), 'O assunto no WhatsApp precisa ser validado e aplicado na central e no seletor.');
must(read('src/data/topics.ts').includes('Conveniado FORP'), 'Assunto oficial do convênio ausente dos contatos.');
must(read('src/pages/quem-somos/index.astro').includes('Ser referência em Saúde e Segurança do Trabalho'), 'Visão institucional não atualizada.');
for(const city of ['Cambuí','Camanducaia','Monte Verde','Joanópolis','Bragança Paulista']) must(data.includes(city), `Localidade ausente: ${city}`);
for(const num of ['5535988850459','5511914622444','5511999903346']) must(data.includes(num), `Número ausente: ${num}`);
for(const file of ['forp-hero.svg','forp-institucional.svg','forp-medicina.svg','forp-engenharia.svg','forp-capacitacao.svg']) must(existsSync(join(root,'public/images',file)), `Imagem ausente: ${file}`);
const allAstro = [...new Set([index,servicePage,contact,read('src/pages/index.astro'),read('src/components/Header.astro')])];
for(const astro of allAstro) for(const m of astro.matchAll(/href="(\/(?!\/)[^"#?]*)/g)) {
 const route = m[1];
 if(route === '/' || route === '/contato/') continue;
 must(routes.includes(route), `Link interno estático sem rota: ${route}`);
}

// Fotos originais: os caminhos disponíveis devem ser locais e válidos; backups SVG permanecem.
const importedPhotos = JSON.parse(read('src/data/downloadedPhotos.json'));
for (const [name, asset] of Object.entries(importedPhotos)) {
  must(/^\/images\/originais\/[a-z0-9-]+\.(?:jpg|png|webp|avif)$/.test(asset), `Foto original com caminho inválido: ${name}`);
  must(existsSync(join(root, 'public', asset.replace(/^\//, ''))), `Foto original indisponível no projeto: ${name}`);
}
must(read('src/data/media.ts').includes('downloadedPhotos'), 'Fotografias oficiais não foram integradas ao catálogo de mídia.');
must(read('src/pages/unidades/index.astro').includes('<UnitPhotoGallery/>'), 'Galeria ausente da página de unidades.');

// Fase 8 — somente variantes responsivas locais, originadas do próprio acervo.
const photoSources = JSON.parse(read('scripts/fotos-forp-fontes.json'));
const allowed = new Set(photoSources.map(item => item.id));
const optimized = JSON.parse(read('src/data/optimizedPhotos.json'));
for (const [id, original] of Object.entries(importedPhotos)) {
  must(allowed.has(id), `Foto não catalogada: ${id}`);
  must(typeof original === 'string' && original.startsWith('/images/originais/'), `Arquivo original fora do diretório autorizado: ${id}`);
}
for (const [id, item] of Object.entries(optimized)) {
  must(allowed.has(id), `Otimização de imagem não catalogada: ${id}`);
  must(importedPhotos[id] === item.original, `Imagem otimizada não corresponde ao original: ${id}`);
  must(Array.isArray(item.variants) && item.variants.length > 0, `Sem versões otimizadas: ${id}`);
  let lastWidth = 0;
  for (const image of (item.variants || [])) {
    must(/^\/images\/otimizadas\/[a-z0-9-]+-\d+\.webp$/.test(image.src), `Caminho otimizado inválido: ${id}`);
    const filename = join(root, 'public', image.src.slice(1));
    must(existsSync(filename), `Versão WebP não encontrada: ${image.src}`);
    if(existsSync(filename)) {
      const bytes = readFileSync(filename);
      must(bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP', `Arquivo WebP corrompido: ${image.src}`);
      must(statSync(filename).size <= 2_500_000, `WebP muito pesado (mais de 2,5 MB): ${image.src}`);
    }
    must(Number.isInteger(image.width) && image.width > lastWidth && image.width <= 1600, `Largura inválida na versão responsiva: ${id}`);
    lastWidth = image.width;
  }
}
must(read('src/components/MediaPanel.astro').includes('srcset={asset.srcSet}'), 'Fotos sem srcset responsivo.');
must(read('src/components/UnitPhotoGallery.astro').includes('data-gallery-open'), 'Galeria navegável não encontrada.');
must(read('src/components/UnitPhotoGallery.astro').includes("touchend"), 'Galeria sem navegação por gesto no celular.');
must(read('src/styles/phase10.css').includes('.mobile-actions :is(a,button)'), 'Estilos do botão de atendimento móvel ausentes.');
// Fase 12 — seleção de unidade continua acessível mesmo se o navegador não executar JS.
must(mobile.includes('<a href="/contato/"') && mobile.includes('data-open-whatsapp'), 'Ação inferior mobile precisa ter link de reserva para /contato/.');
must(chooser.includes('<a href="/contato/"') && chooser.includes('data-open-whatsapp'), 'Botão flutuante precisa ter link de reserva para /contato/.');
must(chooser.includes('dialog-unit-address') && chooser.includes('/unidades/#${unit.id}'), 'Seletor precisa oferecer endereço da unidade.');
must(read('src/layouts/BaseLayout.astro').includes('phase12.css'), 'Fase 12 sem estilos globais.');
// Fase 13 — acabamento visual sem remover os comportamentos anteriores.
must(existsSync(join(root,'src/styles/phase13.css')), 'Camada de acabamento visual da Fase 13 ausente.');
must(layout.includes('phase13.css'), 'Layout não inclui os estilos da Fase 13.');
must(read('src/components/MediaPanel.astro').includes('data-media-kind'), 'Distinção entre foto real e ilustração não encontrada.');
must(existsSync(join(root,'scripts/relatorio-visual.mjs')), 'Relatório visual local ausente.');


// Fase 14 — contato por ligação além do WhatsApp, sem links aninhados.
must(contact.includes('class="contact-option-row"') && contact.includes('class="contact-call"'), 'Contato sem ligação direta por unidade.');
must(contact.includes('href={`tel:+${unit.whatsapp}`}'), 'Contato sem links tel: da unidade.');
must(read('src/pages/unidades/index.astro').includes('href={`tel:+${unit.whatsapp}`}'), 'Unidades sem links tel: de ligação.');
must(layout.includes('phase14.css'), 'Layout não inclui a camada de revisão da Fase 14.');
must(existsSync(join(root, 'scripts/audit-aprovacao.mjs')), 'Auditoria de aprovação ausente.');

// Fase 11 — marca oficial opcional e fotos nas fichas de unidade.
must(existsSync(join(root,'src/components/BrandMark.astro')), 'Componente de marca ausente.');
must(read('src/components/Header.astro').includes('<BrandMark context="header"/>'), 'Marca não integrada ao cabeçalho.');
must(read('src/components/Footer.astro').includes('<BrandMark context="footer"/>'), 'Marca não integrada ao rodapé.');
must(read('src/pages/unidades/index.astro').includes('unit-gallery-link'), 'Cartões sem atalho para as fotos das unidades.');
must(read('src/layouts/BaseLayout.astro').includes('phase11.css'), 'Refinamentos visuais da Fase 11 ausentes.');
const brandInfo = JSON.parse(read('src/data/brandManifest.json'));
if (brandInfo.src) {
 must(brandInfo.src === '/images/marca/forp-logo-oficial.png', 'Caminho de marca oficial inválido.');
 must(existsSync(join(root,'public/images/marca/forp-logo-oficial.png')), 'Manifesto da marca aponta para arquivo inexistente.');
}

if (errors.length) { console.error('PRÉ-VALIDAÇÃO FALHOU:\n'+errors.map(s=>'- '+s).join('\n')); process.exitCode = 1; }
else console.log(`PRÉ-VALIDAÇÃO OK — ${routes.length} páginas, ${matches.length} serviços e 5 localidades com 3 números.`);
