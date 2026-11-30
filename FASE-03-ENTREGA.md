# FORP — Fase 03 | Arquivos locais, SEO, segurança e prévia isolada

**Entrega:** 16 de novembro de 2026  
**Base:** projeto completo da Fase 02; esta pasta inclui todos os arquivos, não apenas um patch.

## O que foi implementado

1. **Imagens locais:** os cinco arquivos vetoriais originais em `public/images/forp-*.svg` substituem integralmente as cinco imagens servidas pelo Wix. Nenhuma imagem do antigo provedor é carregada nas páginas. Ilustrações são provisórias: **não representam fotografias reais das unidades**, e poderão ser trocadas pelo acervo oficial com direitos de uso confirmados.
2. **Exibição e desempenho:** o mesmo `MediaPanel.astro` atende todas as páginas, informa dimensões corretas de imagem, carrega o hero com prioridade alta e utiliza carregamento adiado nos demais casos. SVGs são leves, locais, escaláveis e independentes de fontes/CDNs.
3. **SEO seguro:** prévia é não indexável por padrão (metatag, `robots.txt` e `X-Robots-Tag`). A indexação e o sitemap de produção são habilitados *somente* ao executar o build com `PUBLICATION_MODE=production` e `SITE_URL` igual ao domínio final.
4. **Cabeçalhos:** `_headers` gerado para Cloudflare Workers estático com regras de segurança e política de recursos locais.
5. **Auditoria automática:** `npm run audit` valida rotas, links internos, presença de arquivos, modo SEO, central de cinco localidades e três números. `npm run verify` roda análise Astro, build e auditoria, também configurados em GitHub Actions.
6. **WhatsApp preservado:** seletor global e página `/contato/` mantêm as cinco localidades, com três números de destino, conforme site e cartão.
7. **Acessibilidade:** reforço dos estados de foco, rolagem de âncoras e composição responsiva em telas pequenas.

## Para abrir no VS Code (Windows)

Não copie `node_modules` de projetos antigos. Use **Node 22.23.4 ou mais recente compatível**.

```powershell
npm ci
npm run dev
```

No navegador: `http://localhost:4321/`

Para conferir a entrega local:

```powershell
npm run verify
npm run preview
```

Se quiser fazer apenas o build sem a análise Astro: `npm run build`.

## Prévia pública sem mudar DNS nem webmail

Publicar **somente** em um Worker de demonstração separado. Não vincular `www.forp.com.br` nesta fase. A configuração `wrangler.jsonc` usa o nome `forp-site-preview`, lê `dist` e deixa a rota 404 explícita.

```powershell
npm run build
npx wrangler login
npx wrangler deploy
```

A URL real `*.workers.dev` virá do Cloudflare depois do deploy; este ZIP não inventa URL nem afirma que já está online. Veja o resultado da auditoria e teste antes de compartilhar com a empresa. A prévia é marcada para **não indexar**, mas **não tem senha** — não exponha informações privadas nessa URL.

### Publicação definitiva em momento posterior (NÃO EXECUTAR AGORA)

1. Obter aprovação da FORP sobre contatos, nomes, endereço, textos, imagens e política de privacidade.
2. Obter acesso ao domínio/DNS e identificar **onde está hospedado o e-mail**. Salvar os registros atuais (MX, TXT/SPF, DKIM, DMARC etc.) antes de qualquer alteração.
3. Se for a hora de migrar, usar em PowerShell:

```powershell
$env:PUBLICATION_MODE='production'
$env:SITE_URL='https://www.forp.com.br'
npm run verify
```

4. Somente depois de testes e aprovação, planejar DNS/publicação com o responsável pelo domínio. **Não** excluir/editar registros de e-mail para trocar a hospedagem do site.

Para voltar ao modo seguro de prévia na mesma sessão:

```powershell
Remove-Item Env:PUBLICATION_MODE -ErrorAction SilentlyContinue
Remove-Item Env:SITE_URL -ErrorAction SilentlyContinue
npm run build
```

## Verificações obrigatórias antes do domínio final

- Confirmar por escrito as cinco localidades e os três WhatsApps (números podem mudar).
- Substituir a logo vetorial **provisória** (`public/forp-brand.svg`) pelo original oficial em vetor, se disponibilizado.
- Fornecer fotografias originais/autorizadas da FORP para substituir as ilustrações abstratas, se desejado.
- Revisar com a FORP a política de privacidade e dados do controlador, sobretudo antes de incorporar formulários, analytics ou campanha de mídia paga.
- Testar menu e seletor WhatsApp no celular, clique e teclado, foco, mapa, links, zoom e contraste.
- Testar Lighthouse mobile/desktop na URL publicada real. Não declarar pontuações sem medir.
- **Só imprimir o cartão com QR Code apontando para `https://www.forp.com.br/contato/` quando a migração estiver efetivamente concluída.**

## Estrutura relevante

- `src/data/site.ts` — endereços e WhatsApp por localidade.
- `src/data/services.ts` — conteúdo dos serviços.
- `src/data/media.ts` — catálogo de ilustrações/futuras fotografias.
- `src/styles/phase3.css` — refinamentos desta etapa.
- `scripts/audit-site.mjs` — validação do resultado gerado.
- `scripts/postbuild.mjs` — controla `robots.txt`, `_headers` e sitemap.
- `.github/workflows/validar-site.yml` — verificação em pushes e PRs.

## Próxima fase sugerida

Fase 04 — finalização comercial: aprimorar conversão e microinterações, revisar todos os textos e CTAs com a FORP, preparar imagens/fotos oficiais e ensaiar um deploy de demonstração para aprovação do cliente.
