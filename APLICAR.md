ARQUIVOS INCLUÍDOS
- src/components/BrandMark.astro
- src/styles/logo-exata-header.css
- public/images/marca/forp-logo-exata-cabecalho.png

PASSOS:
1. Substitua src/components/BrandMark.astro.
2. Copie public/images/marca/forp-logo-exata-cabecalho.png.
3. Abra src/layouts/BaseLayout.astro (ou o arquivo central onde os CSS são importados) e adicione:
   import '../styles/logo-exata-header.css';
   logo após os demais imports de CSS.
4. Rode:
   npm run apresentar
