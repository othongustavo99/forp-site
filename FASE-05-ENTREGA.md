# FORP · Fase 05 — Revisão comercial e prévia de aprovação

## O que mudou
1. Página **Dúvidas frequentes** em `/duvidas-frequentes/`, com 6 perguntas, leitura acessível por `details`/`summary` e navegação sem JavaScript.
2. FAQ resumida na **página inicial**, com ligação à versão completa.
3. Área de orientação comercial após a pesquisa de serviços.
4. Ajustes de legibilidade, foco de teclado e experiência móvel em `phase5.css`.
5. Menu móvel agora atualiza o rótulo de abrir/fechar e fecha quando o visitante seleciona um destino.
6. SEO mantém o modo de prévia sem indexação; página nova entra no sitemap somente no modo oficial. Produção exige explicitamente domínio `forp.com.br` ou `www.forp.com.br`.
7. Os testes de pré-validação e auditoria incluem a página FAQ.

## Como atualizar
- Recomenda-se **substituição do projeto inteiro** (menos pastas pessoais não incluídas, como `.env`). O pacote contém todos os arquivos das etapas anteriores.
- Antes, salve backup da pasta atual.
- No Windows, dentro da pasta nova: `npm ci`, depois `npm run verify` e `npm run dev`.
- Node deve obedecer a versão mínima do `package.json`; prefira a indicada em `.node-version`.

## O que testar manualmente
1. Home: ver FAQ após unidades; abrir e fechar perguntas com mouse e teclado.
2. `/duvidas-frequentes/`: responder às 6 perguntas; testar em 360/390/768/1440 px.
3. `/servicos/`: pesquisar PCMSO, PGR e NR 35; confira link de contato e bloco de dúvidas.
4. `/contato/`: conferir os cinco destinos e os três números; testar mensagens contextuais via catálogo.
5. Abrir/fechar o menu mobile e pressionar ESC; abrir e fechar o seletor de WhatsApp.
6. `npm run verify` deve concluir sem falhas. Confira também o `npm audit` manualmente.
7. Conferir os textos com a FORP antes de publicar; não há confirmação de identidade visual definitiva nem de fotografias autorizadas.

## Atenção
Não publicamos nada; não houve alterações no domínio, DNS ou no webmail. Ilustrações e logo atuais são provisórios.
**Prévia online não é privada:** noindex reduz indexação, mas não impede acesso a quem tem o link. Consulte `PUBLICAR_PREVIA.md` antes de publicar.
