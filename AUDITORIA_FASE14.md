# Auditoria do projeto FORP — Fase 14 (ZIP recebido em 16/11/2026)

## Resultado

- A estrutura do código-fonte contém 11 páginas institucionais, 30 serviços e as cinco localidades previstas.
- Os três contatos WhatsApp correspondem aos números que constam no site público da FORP no momento da conferência.
- O ZIP enviado continha **16 imagens originais, 46 variações WebP e o logo oficial**, mas os manifestos em `src/data` estavam vazios. Assim, o `dist/` incluído no ZIP usava ilustrações e logotipo de reserva.
- O `dist/` do ZIP enviado estava desatualizado em relação à Fase 14. A auditoria de aprovação falhou no HTML antigo, mas os elementos correspondentes já estão presentes no código-fonte. O teste correto é compilar novamente.
- O ZIP enviado continha `node_modules/`, `.astro/` e `dist/`. Esses diretórios **não entram** na versão limpa, porque devem ser gerados na instalação e no build e podem depender do sistema operacional.

## Correção aplicada

Os três manifestos `src/data/downloadedPhotos.json`, `src/data/optimizedPhotos.json` e `src/data/brandManifest.json` foram gerados de novo a partir dos arquivos já presentes. Todos os 16 originais e as 46 variantes WebP foram abertos e validados. O logo original tem proporção vertical (629 x 640): o componente atual mantém, por design, uma marca horizontal de reserva no **cabeçalho** e exibe a marca oficial em outros contextos. A futura troca do logo horizontal deve ser validada visualmente com a FORP.

Depois da correção, foram executados com sucesso `node scripts/audit-source.mjs`, `node scripts/status-fotos.mjs`, `node scripts/status-identidade.mjs` e `node scripts/relatorio-visual.mjs`. O resultado do acervo foi 16/16 fotos, 46/46 variantes, e logo disponível.

## Instruções — correção rápida

1. Faça backup da pasta do projeto atual.
2. Extraia `FORP_Fase_14_Correcao_Imagens.zip` **na raiz** do projeto, preservando os caminhos `src/data/...` e substituindo os 3 arquivos.
3. Não é necessário baixar imagens novamente. Se as fotos reais permanecerem na pasta `public/images/`, os manifestos já apontam corretamente para elas.
4. No terminal do Windows, dentro da pasta do site:

```powershell
npm run checar:apresentacao
npm run visual:verificar
npm run apresentar
```

No primeiro comando, o processo faz uma nova compilação da versão atual, substituindo o `dist/` desatualizado.

## Instruções — projeto completo limpo

1. Extraia a pasta `forp-site` do ZIP completo em um diretório novo.
2. Execute:

```powershell
npm ci
npm run checar:apresentacao
npm run apresentar
```

Se utilizar `npm run marca:forp` ou `npm run fotos:reindexar`, eles devem reconhecer os arquivos já presentes; não há necessidade de buscar novamente o acervo pela internet.

## Limitações

Não foi possível executar `npm ci`, `astro check`, `astro build` e o teste real de navegação neste ambiente: o Node disponível é 22.16.0 (abaixo do requisito >=22.23.4) e o acesso ao registro npm falhou. A versão compacta deve ser testada no Windows do usuário. Não foram alterados o domínio, DNS, webmail nem a hospedagem existente.

Antes da publicação, a FORP deve aprovar os textos, fotos, números, endereços e a política de privacidade. Verifique também se todos os três números recebem **ligações telefônicas**, além de WhatsApp.
