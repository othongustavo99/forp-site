# FORP — Fase 14: versão aprovada para implantação

A Fase 13 foi considerada concluída. Esta atualização é incremental e não altera serviços, números de WhatsApp, páginas ou DNS.

## Mudanças

- Cinco contatos passam a oferecer **WhatsApp e ligação telefônica** na página `/contato/`. Os links `tel:` reutilizam exatamente os três números já cadastrados; nenhuma linha nova foi criada.
- As fichas em `/unidades/` também oferecem ligação ao tocar no número, especialmente útil no celular.
- A página pública `/privacidade/` foi revisada para retirar linguagem de rascunho, mantendo as limitações técnicas reais do site e a indicação do mês da atualização. A aprovação comercial do site foi confirmada; eventuais orientações jurídicas adicionais devem ser tratadas separadamente.
- A página Quem Somos deixa de exibir uma legenda sobre a origem técnica do logotipo.
- Nova camada `src/styles/phase14.css` com ajustes de layout, estados de foco e telas pequenas.
- A auditoria `npm run audit:aprovacao`, agora integrada em `npm run verify`, verifica o conteúdo compilado, 11 rotas e os canais de contato.

## Instalação rápida (recomendada)

1. Faça um backup da pasta da Fase 13.
2. Extraia `FORP_Fase_14_Somente_Alteracoes.zip` **dentro da pasta raiz** do projeto, preservando os caminhos de arquivo e autorizando substituições.
3. As fotografias e marca em `public/images/originais/` e `public/images/marca/` não são modificadas pelo pacote de alterações.
4. Execute:

```powershell
npm run checar:apresentacao
npm run apresentar
```

Caso deseje reiniciar do zero, o ZIP completo também é fornecido. Nesse caso, copie suas fotos e logo da Fase 13 para as mesmas pastas e execute `npm ci`, `npm run fotos:reindexar` e `npm run checar:apresentacao`.

## Testes da reunião

- Notebook: `http://localhost:4321/`
- Celular: mesmo Wi-Fi e endereço **Network** mostrado pelo Astro ou `npm run rede`; pode ser necessário autorizar o Node no firewall de rede privada do Windows.
- Abrir `/contato/` e verificar as cinco unidades, o WhatsApp e o botão **Ligar**.
- Conferir `/unidades/`, a busca por **PCMSO**, **PGR** e **NR 35**, galeria e versão mobile.
- Executar `npm run visual:verificar` e revisar `RELATORIO_VISUAL_FORP.md`.

**Nota de implantação:** este projeto ainda não foi publicado no domínio oficial. A versão está aprovada; falta executar a migração segura para o Cloudflare, conforme `PUBLICACAO_CLOUDFLARE.md`.

## Limites da aprovação

A checagem automática não substitui a aprovação institucional do conteúdo, das fotografias e da política de privacidade. Também não valida navegadores ou celulares fisicamente. A instalação final no domínio existente exige autorização e conferência dos registros DNS e do serviço de e-mail.
