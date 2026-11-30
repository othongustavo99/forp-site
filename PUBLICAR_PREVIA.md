# FORP — publicar uma PRÉVIA no Cloudflare Workers

Esta etapa é opcional; nenhum site foi publicado automaticamente.

## Pré-requisitos
- Aprovação da FORP para exibir conteúdo em uma URL temporária, mesmo que não indexável.
- Conta Cloudflare com Workers habilitado e Wrangler autenticado.
- Node 22.23.4+ (preferencialmente versão indicada em `.node-version`).

## No terminal PowerShell do VS Code
```powershell
npm ci
npm run verify
npx wrangler@latest login
npx wrangler@latest deploy
```

O arquivo `wrangler.jsonc` usa **nome independente `forp-site-preview`** e publica somente `./dist`. A URL exata será informada pela Cloudflare ao concluir o deploy, normalmente um subdomínio `workers.dev` da sua conta. **Não execute se já existir um Worker em produção com esse mesmo nome**: antes verifique no painel ou renomeie `name` em `wrangler.jsonc` para algo exclusivo, como `forp-previa-NOME`.

A prévia é compilada no modo padrão, que adiciona meta `noindex`, `robots.txt` com `Disallow: /` e cabeçalho `X-Robots-Tag: noindex, nofollow`. **Isso não é uma barreira de acesso**: qualquer pessoa com o link poderá ver o conteúdo. Para restringir acesso, configure autenticação de acesso (por exemplo, Cloudflare Access), que NÃO está incluída no projeto.

**Nunca** configure `PUBLICATION_MODE=production` ou `SITE_URL` para publicar essa prévia. O projeto só aceita modo produção para o domínio oficial, mediante configuração explícita. Não crie DNS, rotas ou domínio customizado para o Worker de prévia.

## Teste depois do deploy
1. Abra a URL do Worker no computador e no celular, inclusive redes diferentes.
2. Teste todas as páginas, filtros e menu; confirme a política `noindex` no HTML e na resposta HTTP.
3. Verifique `https://.../contato/`, abra o WhatsApp das 5 localidades e confira os números.
4. Teste arquivo inválido: o Worker deve responder 404.
5. Envie o link à FORP apenas após conferir textos, imagens e contatos.

## Produção futura (não executar agora)
Antes da troca do domínio, confirme **acesso ao registrador/DNS, hospedagem atual, backups, registros MX/SPF/DKIM/DMARC do e-mail e dependências do webmail**. Trocar nameservers ou apagar registros DNS pode interromper recebimento de e-mails. Crie um plano de mudança e de reversão. A produção futura deve ser configurada e testada em fase própria.

Documentação oficial: https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/
