# Correção pontual — Fase 11

## Sintomas corrigidos

O comando `npm run checar:apresentacao` falhava em `astro check` com erros
`Cannot find name 'process'` e `Cannot find module 'node:fs' / 'node:path'`
no arquivo `src/data/brand.ts`, porque `@types/node` não estava declarado como
uma dependência de desenvolvimento. Havia também uma importação não usada
(`readFile`) no script de download do logotipo.

## Alterações

- `src/data/brand.ts`: passa a usar **somente o manifesto JSON** para determinar
  qual logotipo deve ser exibido. O manifesto é gerado apenas após validar o
  download. O `npm run preflight` já confere se o PNG realmente existe.
- `scripts/obter-logo-forp.mjs`: remove a importação não utilizada.

Nenhum pacote novo foi adicionado. O `package-lock.json` foi preservado, portanto
`npm ci` continua funcionando normalmente. As páginas e os contatos não foram
alterados.

## Aplicar

**Se estiver usando o pacote completo:** faça backup da pasta anterior,
extraia o novo ZIP e copie a pasta `public/images/originais/` e eventuais
arquivos que você baixou em `public/images/marca/` para os mesmos caminhos.
Também preserve os manifests gerados localmente se tiver baixado as imagens:
`src/data/downloadedPhotos.json`, `src/data/optimizedPhotos.json` e
`src/data/brandManifest.json`. **Não misture** um manifesto com arquivos
inexistentes, pois o preflight avisará.

**Se preferir alterar apenas 2 arquivos:** substitua
`src/data/brand.ts` e `scripts/obter-logo-forp.mjs` da pasta atual, sem mexer
nas imagens ou nos arquivos JSON locais.

## Testar no PowerShell

```powershell
npm run checar:apresentacao
npm run apresentar
```

A correção foi verificada por pré-auditoria local e checagem sintática do script.
O `astro check` completo deve ser executado no seu Windows.
