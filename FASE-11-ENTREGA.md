# FASE 11 — Identidade institucional e fotos nos cartões de unidades

## Modificações entregues

- `BrandMark.astro`: marca institucional com substituição automática pelo arquivo original, caso exista localmente. Se a imagem original for vertical, preserva o logotipo horizontal legível no cabeçalho e utiliza o arquivo original no rodapé e em Quem somos.
- `scripts/obter-logo-forp.mjs`: recupera o PNG do logotipo publicado no site oficial, elimina apenas margens externas quase brancas e salva uma cópia local; não altera o site original.
- `src/data/brandManifest.json`: manifesto criado/atualizado pelo script. No ZIP vem vazio porque a imagem original não pôde ser recuperada aqui.
- `src/pages/unidades/index.astro`: passa a mostrar fotografia real no cartão da unidade quando houver imagem local. Unidades sem foto ficam com apresentação limpa, sem imagem inventada.
- `src/styles/phase11.css`: ajustes de marca, cartões de fotos e telas menores.
- `scripts/status-identidade.mjs`: relatório local de acervo e pontos de aprovação.
- Preservadas todas as 11 rotas institucionais, 30 serviços, cinco localidades, três números e seletor global de WhatsApp.

## Passo a passo para o Windows

1. Faça uma cópia da Fase 10 e extraia o ZIP da Fase 11 em uma nova pasta.
2. Se já possui fotografias baixadas, copie a **pasta inteira** `public/images/originais/` da Fase 10 para a mesma localização da Fase 11.
3. Execute:

```powershell
npm ci
npm run fotos:reindexar
npm run marca:forp
npm run checar:apresentacao
npm run apresentar
```

**Se `npm run marca:forp` falhar:** o site continuará funcionando. O provedor de mídia pode bloquear o download. Peça o logotipo original à FORP e salve uma cópia PNG em `public/images/marca/forp-logo-oficial.png`; então execute `npm run marca:forp` novamente para registrar a imagem local (ele prefere o arquivo já existente). Evite fotos do cartão de visita para não perder qualidade.

**Se ainda não tiver fotografias:** utilize `npm run fotos:forp` no lugar de `npm run fotos:reindexar`. Em seguida, execute `npm run marca:forp`, `npm run checar:apresentacao` e `npm run apresentar`.

## O que conferir ao apresentar

1. Página inicial: imagem da FORP e cartões das especialidades.
2. Página Quem somos: marca original, se recuperada, além do texto institucional.
3. Página Unidades: fotos originais em cartões quando disponíveis, WhatsApps e mapas.
4. Smartphone: menu, barra inferior, escolha da unidade pelo WhatsApp, galeria por toque.
5. Pesquisa no catálogo (PCMSO, PGR e NR 35) e fluxo de contato.

## Notas importantes

As imagens originais **não** estão embutidas neste ZIP, pois o ambiente de edição não teve acesso à hospedagem Wix; o novo comando obtém a marca no seu PC e as ferramentas anteriores gerenciam as fotografias. Nenhuma hospedagem temporária foi criada. A compilação Astro completa deve ser confirmada no Windows com `npm run checar:apresentacao`.
