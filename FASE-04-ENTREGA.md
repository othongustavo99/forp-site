# FORP — Fase 04 | Catálogo de serviços e conversão

## Entregas
- Catálogo pesquisável e filtrável por área em `/servicos/#catalogo` com os serviços de cada especialidade já presentes na Fase 3. Não há backend nem coleta de pesquisas.
- Cada resultado aponta para uma seção específica em sua página de serviço, identificada por âncora.
- Cada cartão de serviço oferece o link **Solicitar orientação** para `/contato/?assunto=...`, com o assunto previamente preenchido nas mensagens do WhatsApp.
- O seletor flutuante do WhatsApp, nas três páginas de especialidade, inclui automaticamente o assunto da área na mensagem.
- Ajustes de acessibilidade e responsividade, especialmente dos filtros, buscas, navegação móvel e botões.
- Ajuste do hint de TypeScript: importação `dirname` não usada removida.
- Auditoria local ampliada para verificar o catálogo, âncoras e CTAs; também incluído `npm run preflight` para checagem sem dependências externas.

## Instalação (substituição completa, como nas fases anteriores)
1. Faça backup da pasta atual `forp-site` e copie `.env` pessoal se houver.
2. Extraia o conteúdo de `forp-site-fase-04` para sua pasta de trabalho ou substitua o projeto anterior.
3. No VS Code, no diretório do novo projeto, execute `npm ci` e `npm run verify`.
4. Para visualizar, use `npm run dev` e abra http://localhost:4321/.

**Node recomendado:** confira `.node-version` (24.11.0) e `package.json` (mínimo 22.23.4).

## Testes manuais para aprovar a fase
- `/servicos/`: digite `PCMSO`, `pgr`, `NR 35` e palavras sem acento; teste os 4 filtros, limpe a busca, confira o estado sem resultados.
- Clique no resultado de uma pesquisa; a página deve abrir na descrição daquele serviço.
- Clique em **Solicitar orientação**; na central de contato, o assunto deve aparecer e os cinco links de WhatsApp devem incluí-lo.
- Na página de uma especialidade, abra o WhatsApp flutuante: deve incluir a especialidade na mensagem.
- Teste larguras 360 px, 390 px, 768 px e desktop; confira barra de filtros, menu móvel e modal.
- Rode `npm audit` para identificar a dependência moderada que apareceu em `npm ci`; **não use `npm audit fix --force` sem revisar**.

## Preparação para publicação
Esta etapa **não publica o site**. O modo padrão continua PRÉVIA com `noindex` e sem sitemap público. A futura configuração de domínio, DNS, e-mail/webmail e os números de telefone permanecem intactos.
Não imprimir novo QR Code até confirmar funcionamento do domínio real e links de WhatsApp com a FORP.
Não usar fotos externas sem arquivos originais e autorização; os vetores locais atuais são provisórios.

## Fase 5 proposta
Revisão final de conteúdo e identidade (logo oficial + fotografia autorizada), avaliação acessível em dispositivos reais, checagem de SEO, auditoria de dependências e publicação em endereço temporário sem indexação; encaminhar para aprovação da FORP.
