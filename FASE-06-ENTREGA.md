# Entrega Fase 06 — FORP | Apresentação local, conversão e mobile

**Base:** Fase 05 aprovada pelo usuário. Esta pasta é o projeto completo, não somente diferenças.

## O que mudou

1. `src/components/MobileActions.astro` + `src/styles/phase6.css`: barra inferior mobile com catálogo e contato por unidade, sem sobrepor o WhatsApp flutuante (que segue no desktop).
2. `src/components/QuickServiceLinks.astro`: atalhos reais de Medicina, PGR e Treinamentos na Home.
3. `src/pages/index.astro`: seis serviços agora possuem links detalhados; cada bloco de unidade oferece endereço ou contato. Nenhuma estatística fictícia foi adicionada.
4. `src/pages/contato/index.astro`: textos públicos mais profissionais; remoção de conteúdo interno sobre cartão/QR futuro; âncoras por localidade para navegação direta.
5. `src/components/Header.astro`: FAQ incluído no menu principal.
6. `scripts/mostrar-rede.mjs`: mostra os endereços IPv4 não loopback encontrados para teste na rede.
7. `package.json`: comandos `npm run apresentar` e `npm run rede`.
8. `APRESENTACAO_LOCALHOST.md`: roteiro com testes e solução de problemas; README alinhado ao fluxo sem prévia hospedada.
9. `PLANO_DOMINIO_OFICIAL.md`: checklist preventivo para futura migração, sem mudanças realizadas agora.

## Instalação e validação no Windows

```powershell
npm ci
npm run verify
npm run apresentar
```

Depois, em **outro terminal**, `npm run rede` e abra o endereço `Network` no celular conectado à mesma rede.

### Checagens manuais

- Home: blocos 'Acesso rápido' e 'Soluções essenciais' devem levar às páginas específicas.
- Página Serviços: busca por PCMSO, PGR e NR 35; filtro e links funcionando.
- Contato: cinco localidades e três números; ao vir de uma página de serviço, o assunto aparece na mensagem do WhatsApp.
- Mobile (largura 320 a 640px): menu, barra inferior fixa, modal de WhatsApp nas demais telas, sem sobreposições.
- FAQ: link do menu e perguntas expansíveis.
- `npm run verify`: build, auditorias e demais verificações devem concluir sem erros.

## Atenção

- Não distribua o QR Code ainda. O destino final depende da publicação em `https://www.forp.com.br/contato/`.
- Não houve hospedagem, mudança de DNS ou intervenção no webmail.
- Logotipo e vetores são provisórios; confirmar conteúdo com a FORP antes da publicação.
- Os arquivos de deploy de prévia (`PUBLICAR_PREVIA.md` e `wrangler.jsonc`) foram removidos para não induzir hospedagem temporária.
