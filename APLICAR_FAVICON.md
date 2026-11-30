# FORP — Ícone do site (favicon)

Favicon aplicado usando o símbolo verde da imagem fornecida, sem redesenhá-lo.
Apenas foram recortadas as margens e retirada a faixa inferior onde aparecia
parte do nome em laranja.

## Instalação do ZIP completo
Extraia a pasta `forp-site` e abra no VS Code. O projeto está sem as pastas
geradas `node_modules`, `dist` e `.astro`, que são recriadas normalmente.

```powershell
npm ci
npm run checar:apresentacao
npm run apresentar
```

## Instalação da correção rápida
Extraia na raiz da pasta `forp-site`, mantendo `src` e `public` e substituindo
os arquivos existentes. Não é necessário reinstalar dependências.

```powershell
npm run apresentar
```

Abra `http://localhost:4321/favicon-32x32.png` para conferir. Se a aba
mostrar o favicon antigo, feche e reabra a aba ou teste em janela anônima.

## Arquivos adicionados
- public/favicon.png
- public/favicon.ico
- public/favicon-16x16.png, favicon-32x32.png, favicon-48x48.png
- public/apple-touch-icon.png
- public/android-chrome-192x192.png, android-chrome-512x512.png
- public/site.webmanifest
- src/layouts/BaseLayout.astro (atualizado)

As fotos originais, logotipo do cabeçalho e demais arquivos foram preservados.
