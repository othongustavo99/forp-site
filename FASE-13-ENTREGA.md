# FORP — Fase 13: revisão visual para apresentação

## Escopo implementado

- Refinamento editorial da página inicial, fotografias, cartões de especialidades, títulos e chamadas de ação.
- Estilos mais consistentes entre páginas institucionais, unidades, catálogo e rodapé.
- Ajustes para telas de até 385 px, celulares em geral, tablets e desktop, incluindo foco por teclado e modo de movimento reduzido.
- Classificação interna das mídias em **fotografia original** e **ilustração de reserva** (sem chamar material ilustrativo de foto real).
- Novo comando `npm run visual:verificar`, que verifica a existência das imagens, marca e versões responsivas e gera `RELATORIO_VISUAL_FORP.md`.
- Remoção do guia obsoleto de hospedagem pública temporária. A prévia continua **somente no localhost**.

## O que não foi alterado

- Não alteramos número de WhatsApp, QR Code, domínio, DNS, hospedagem ou webmail.
- Continuam as mesmas 11 rotas, 30 serviços, cinco localidades e três telefones.
- Os scripts de obtenção, reindexação e otimização de fotografias originais permanecem preservados.
- Não foram incluídas fotos originais no ZIP; quem já as obteve deve transferir `public/images/originais/` e `public/images/marca/` antes dos testes.

## Instalação

1. Faça backup da fase anterior.
2. Extraia a pasta da Fase 13 em local novo.
3. Copie de sua pasta anterior, **se existirem**, `public/images/originais/` e `public/images/marca/`. Se o logo já estava habilitado, copie também `src/data/brandManifest.json` ou execute `npm run marca:forp` após copiar o PNG, para registrá-lo novamente.
4. Execute os comandos abaixo no terminal do VS Code:

```powershell
npm ci
npm run fotos:reindexar
npm run checar:apresentacao
npm run visual:verificar
npm run apresentar
```

Se ainda não há fotos originais, use `npm run fotos:forp` em vez de `fotos:reindexar` (exige acesso à internet).

## Conferência da reunião

- Computador: `http://localhost:4321/`
- Celular: na mesma rede Wi-Fi, abra o IP indicado por `npm run rede` ou pelo endereço `Network` do Astro.
- Confira sobretudo a home e os três cartões fotográficos, títulos e alinhamentos no celular, fotos das unidades e a galeria, busca por PCMSO/PGR/NR 35, WhatsApp e menu.
- Leia o arquivo `RELATORIO_VISUAL_FORP.md`, gerado localmente, e valide os materiais que ainda estiverem pendentes.

## Status dos testes nesta entrega

- Pré-validação: executada e aprovada no ambiente de edição.
- A compilação completa do Astro (`npm run checar:apresentacao`) deve ser executada no Windows do usuário porque a versão local do Node e as dependências nativas do ambiente de edição não atendem à execução confiável deste projeto.
- Não afirmamos ter realizado testes manuais no seu navegador ou celular.

## Próximo passo

Depois da aprovação visual, a próxima fase será consolidar as pendências de conteúdo/identidade e preparar o checklist de implantação **diretamente no domínio oficial**, sem criar hospedagem intermediária.
