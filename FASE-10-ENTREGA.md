# FASE 10 — Revisão de experiência, apresentação local e qualidade

Esta versão continua o projeto da Fase 9. **Nenhuma hospedagem, domínio ou DNS foi alterado.** O objetivo é apresentar o site à FORP pelo navegador do notebook e pelo celular na mesma rede Wi-Fi.

## O que mudou no código

1. **Acesso ao WhatsApp no celular:** o botão da barra inferior abre diretamente a janela de escolha das cinco localidades, em vez de encaminhar antes para a página de contato. A página `/contato/` continua disponível para quem acessar pelo site e, futuramente, pelo QR Code único.
2. **Galeria institucional:** além dos botões e das setas do teclado, a visualização ampliada permite deslizar as fotos para os lados em telas sensíveis ao toque.
3. **Acessibilidade:** o diálogo do WhatsApp direciona o foco para o botão de fechar ao abrir; o foco volta ao botão que iniciou a ação ao fechar. A barra móvel usa um botão semântico.
4. **Navegação:** acrescentado o link discreto “Voltar ao topo” no rodapé, útil em páginas de serviços longas.
5. **Auditoria pós-build:** o novo script `scripts/audit-experiencia.mjs` verifica se cada página tem um título principal, se os IDs estão duplicados, se os links com `#âncora` chegam ao destino correto, se imagens têm texto alternativo e se os acessos ao WhatsApp continuam presentes.
6. **Organização:** removido o antigo guia de publicação em endereço temporário. A migração será estudada somente depois de a FORP aprovar, diretamente no domínio oficial.

## Como instalar

1. Faça backup da pasta anterior.
2. Extraia este ZIP como projeto novo.
3. Se já recuperou fotos no projeto anterior, copie a pasta `public/images/originais/` para o mesmo caminho neste projeto, sem renomear os arquivos.
4. Abra a pasta no VS Code e execute no PowerShell:

```powershell
npm ci
npm run fotos:reindexar
npm run checar:apresentacao
npm run apresentar
```

Se você **ainda não tiver as fotografias**, use `npm run fotos:forp` no lugar de `npm run fotos:reindexar`. Caso algum arquivo não esteja disponível, a página usa a ilustração vetorial local de reserva.

**O que esperar:** `npm run checar:apresentacao` agora inclui a auditoria de experiência. Se detectar uma âncora quebrada, o terminal exibirá a página de origem e o link afetado.

## Teste manual obrigatório — notebook e celular

- Na home, clique em “Nossas soluções” e em um serviço em destaque; confira o deslocamento até a descrição do serviço.
- Na página `/servicos/`, pesquise `PCMSO`, `NR 35` e uma expressão inexistente. Confira os filtros, o total de resultados e o botão “Limpar filtros”.
- No celular, toque no botão fixo “WhatsApp por unidade”; verifique que o diálogo abre **sem trocar de página**.
- Escolha cada uma das cinco localidades e confira o número que o WhatsApp abre; não envie mensagens reais durante a demonstração sem necessidade.
- Feche o diálogo usando o botão X e a tecla Esc, quando disponível.
- Na página `/unidades/`, confira os endereços e a abertura do mapa.
- Se as fotos oficiais foram recuperadas, abra a galeria e deslize horizontalmente no celular; confira a foto anterior e seguinte.
- Role até o rodapé e experimente “Voltar ao topo”.
- Revise visualmente a home, serviços, quem somos, convênio, unidades, dúvidas e contato em tela pequena.

## Pendências antes da publicação no domínio

- **Logotipo em alta resolução:** o SVG atualmente usado é provisório e precisa ser trocado pelo logotipo oficial fornecido pela FORP.
- **Fotografias:** as imagens originais devem estar presentes em `public/images/originais/`; não estão embutidas no ZIP e não devem depender de URLs da hospedagem antiga.
- **Dados institucionais:** a FORP deve confirmar conteúdo, 5 localidades, 3 números compartilhados, endereços, serviços, convênio e Política de Privacidade.
- **Webmail:** fazer inventário dos DNS de e-mail antes de mudar o apontamento do domínio. Não apagar MX, SPF, DKIM ou DMARC por engano.
- **Produção:** os arquivos continuam em modo de apresentação local com bloqueio de indexação por padrão. A publicação exigirá revisão e build específico para o domínio oficial.

## Validação realizada neste ambiente

- `npm run preflight`: aprovado.
- Sintaxe dos scripts JavaScript: verificada.
- Auditoria completa e `astro build`: **dependem do Windows com Node.js >= 22.23.4 e dos módulos nativos corretos**; a máquina aqui possui Node 22.16 e dependências nativas incompatíveis, portanto esta entrega não é apresentada como compilação de produção já aprovada.
