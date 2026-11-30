# Fotografias originais — FORP

Os identificadores e links das fotos do site antigo estão em `scripts/fotos-forp-fontes.json`. São 16 recursos identificados no Wix, incluindo fotografias de três unidades e imagens das especialidades.

## Como manter e atualizar o acervo

- `public/images/originais/`: guardar os arquivos baixados, sem redimensionar.
- `public/images/otimizadas/`: versões WebP geradas automaticamente (480, 960, 1600 px, quando a resolução original permite).
- `src/data/downloadedPhotos.json`: índice das imagens originais realmente disponíveis.
- `src/data/optimizedPhotos.json`: índice das variantes responsivas válidas.
- `src/data/photoSelection.ts`: fotografia e enquadramento das áreas principais do site.

As imagens são copiadas para o projeto: **o navegador não acessa arquivos do Wix**. Se alguma faltar, o SVG da versão anterior permanece como reserva.

## Novidades da Fase 8

Para recuperar fotos da pasta da Fase 7, copie `public/images/originais/` para a pasta correspondente na Fase 8 e execute `npm run fotos:reindexar`. Este comando não consulta a internet. Para baixar fotos que ainda faltam, use `npm run fotos:forp`.

Para revisar visualmente, execute `npm run fotos:revisar` e abra `material-para-aprovacao/PAINEL_FOTOS_FORP.html`. O arquivo de revisão fica fora de `public/` e **não é publicado** no site.

## Mapeamento atual, sujeito a aprovação

- Capa institucional: `cambui-01`.
- Quem Somos: `cambui-02`.
- Bloco institucional na home: `cambui-03`.
- Cards e páginas das especialidades: `servico-engenharia`, `servico-medicina` e `servico-capacitacao`.
- Galerias: prefixos `cambui-`, `monte-verde-` e `braganca-` — correspondem às seções do Wix de onde foram identificados.
- `banner-medicina` e `banner-capacitacao` estão no acervo, mas não entram na capa para evitar textos embutidos e recortes pouco naturais.

A FORP deve confirmar que as fotos correspondem às unidades e que não são materiais licenciados de terceiros. Não há imagens claramente identificadas para Camanducaia e Joanópolis; estas unidades aparecem normalmente nas páginas de endereço e contato, sem galeria fictícia.
