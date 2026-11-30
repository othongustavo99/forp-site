# FORP | Fase 07 — Fotografias originais e apresentação institucional

## Alterações
- Imagens do **site atual da FORP** identificadas e catalogadas: fotos agrupadas nas seções de Cambuí, Monte Verde e Bragança Paulista; imagens de Engenharia, Medicina e Capacitação.
- Novo comando `npm run fotos:forp` para copiar as fotos diretamente do Wix ao projeto, no computador do desenvolvedor. Não depende do site Wix em tempo de execução após a cópia.
- `src/data/downloadedPhotos.json` é atualizado automaticamente com os caminhos relativos das imagens realmente baixadas.
- Hero, área institucional e cards de serviços passam a preferir fotografias locais, com ilustrações anteriores de reserva caso falte alguma foto.
- Nova galeria de unidades na Home e em `/unidades/`, apresentada **somente** quando existem fotos de cada localidade.
- Melhorias de CSS para enquadramento, mobile, acessibilidade e visualização das imagens.

## Como rodar no Windows
1. Extraia o ZIP, abra a pasta do projeto no VS Code.
2. Execute `npm ci`.
3. Execute **`npm run fotos:forp`** com internet para buscar os arquivos da FORP. O script imprime os downloads e possíveis falhas.
4. Execute `npm run verify` para validar e compilar.
5. Execute `npm run apresentar` e abra `http://localhost:4321/` (ou o IP `Network` no celular conectado ao mesmo Wi-Fi).

**Atenção:** se o Wix bloquear downloads na rede, serão exibidas as ilustrações locais anteriores. Solicite então os arquivos de imagem à FORP e coloque-os na pasta `public/images/originais/`, atualizando `src/data/downloadedPhotos.json`. Não use arquivos de redes sociais de outros autores.

## Fontes e autorização
- Fotos publicadas em `https://www.forp.com.br/` (grupos de unidades e imagens de serviços, 16 recursos mapeados).
- O cliente informou que os materiais do site original pertencem à FORP e autorizou o uso no novo site. Mesmo assim, confirme com ele a permissão para eventuais imagens de bancos de imagem identificadas por nomes como `freepik__...` antes da publicação.
- Nenhuma hospedagem, DNS, webmail ou domínio foi alterado.

## Pendências para o lançamento
- Validar com a FORP qual é a melhor foto de capa e os ambientes exibidos (recortes e localização das fotos).
- Conferir logotipo vetorial oficial, que ainda é uma reconstrução provisória.
- Obter fotografias das unidades Camanducaia e Joanópolis, que não tinham galerias de fotos claramente vinculadas a elas no site atual.
- Planejar migração diretamente para o domínio após aprovação, preservando registros de e-mail.
