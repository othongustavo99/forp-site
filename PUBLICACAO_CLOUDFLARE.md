# Publicação do site FORP — GitHub + Cloudflare Workers

Esta versão está preparada para conectar o repositório `forp-site` ao Cloudflare Workers Builds.

## Configuração do repositório

- Repositório sugerido: `othongustavo99/forp-site` (ou outro repositório privado escolhido pela Frequência40)
- Branch de produção: `main`
- Diretório raiz: `/` (raiz do repositório)
- Arquivo de configuração: `wrangler.jsonc`
- Nome do Worker: `forp-site`
- Versão Node declarada no projeto: `.node-version` (`24.11.0`)

## Configuração em Workers Builds

Ao conectar o repositório GitHub no Cloudflare Workers:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Root directory: `/` (ou deixar vazio, conforme a interface)
- Production branch: `main`

O nome do Worker no painel Cloudflare precisa ser exatamente `forp-site`, igual ao campo `name` em `wrangler.jsonc`.

## Primeira publicação de teste

1. Conecte o repositório e faça a primeira publicação sem definir `PUBLICATION_MODE` nem `SITE_URL` como variáveis de build.
2. O site será compilado em modo de prévia. Nesse modo, o projeto escreve `robots.txt` com `Disallow: /` e o cabeçalho `X-Robots-Tag: noindex, nofollow`.
3. Teste o endereço `*.workers.dev` fornecido pela Cloudflare, incluindo `/`, `/contato/`, `/unidades/`, `/servicos/` e `/privacidade/`.
4. Confira navegação em computador e celular, imagens, links tel:, WhatsApp, galeria e páginas de serviço.

## Build oficial (somente após inventário DNS)

Nas configurações do Worker, em **Settings > Build > Build variables and secrets**, configure as variáveis de build:

- `PUBLICATION_MODE` = `production`
- `SITE_URL` = `https://www.forp.com.br`

Depois, execute um novo build/deploy. O projeto só aceita esses valores para `forp.com.br` ou `www.forp.com.br` e gera `sitemap.xml`, `robots.txt` e os cabeçalhos de produção.

## Domínio e e-mail — ordem obrigatória

1. Adicionar `forp.com.br` como zona na Cloudflare.
2. Comparar os registros DNS existentes no provedor atual com os registros importados na Cloudflare.
3. Preservar os registros de e-mail e serviços relacionados: MX, SPF, DKIM, DMARC, `mail`, `webmail`, autodiscover e outros registros realmente utilizados.
4. Só depois da conferência, trocar os nameservers no Registro.br pelos atribuídos à zona Cloudflare.
5. Validar recebimento e envio de e-mails corporativos antes de alterar os registros web.
6. Adicionar `www.forp.com.br` como Custom Domain do Worker `forp-site` e testar HTTPS.
7. Configurar o domínio raiz `forp.com.br` como endereço alternativo/redirecionamento para `www.forp.com.br`, conforme o estado real dos registros DNS e a configuração disponível no painel Cloudflare.

**Não apagar os registros de e-mail. Não cancelar a Locaweb. Não remover o site/plano Wix antes de o novo domínio estar atendendo corretamente e os e-mails terem sido testados.**

## Validação antes de encerrar a Wix

- [ ] `https://www.forp.com.br/` abre com HTTPS válido.
- [ ] Páginas institucionais e páginas de serviço abrem diretamente.
- [ ] `/404/` e URLs inválidas exibem comportamento esperado.
- [ ] Imagens e fontes carregam.
- [ ] Links de WhatsApp e telefone funcionam em celular.
- [ ] `sitemap.xml` e `robots.txt` apontam para o domínio oficial.
- [ ] E-mails corporativos enviam e recebem mensagens.
- [ ] Domínio raiz e `www` se comportam conforme a regra escolhida.
- [ ] Existe cópia/backup do site Wix e plano de retorno.

Só depois de todos os itens acima, a FORP pode autorizar a retirada do site/plano antigo da Wix.
