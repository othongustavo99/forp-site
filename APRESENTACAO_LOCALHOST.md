# FORP — Roteiro de apresentação no PC e no celular | Fase 13

## Antes de sair para a reunião

1. Verifique que Node e npm estão instalados e que o projeto funciona no notebook.
2. Importe as fotos já recuperadas: `public/images/originais/` (e a marca, se disponível).
3. Execute `npm ci` se esta pasta foi extraída agora; depois `npm run fotos:reindexar` e `npm run reuniao:verificar`.
4. Anote as pendências de marca e fotografias reportadas no terminal.
5. Execute `npm run apresentar` e **mantenha o terminal aberto**. Teste o site em `http://localhost:4321/`.
6. Se quiser mostrar no celular, conecte-o ao mesmo Wi-Fi que o notebook e acesse `http://IP-DO-NOTEBOOK:4321/` usando o IP indicado em `npm run rede`.

## Demonstração sugerida (ordem)

1. **Home no PC:** linguagem visual, foto principal, áreas de atuação e presença regional.
2. **Serviços:** pesquise PCMSO, PGR e NR 35. Abra uma descrição.
3. **Contato personalizado:** clique em Solicitar orientação, confira o assunto e escolha a unidade.
4. **WhatsApp único:** clique no acionador flutuante, veja as cinco localidades e os endereços. Explique que três números atendem cinco localidades.
5. **Unidades:** mostre endereços e fotos, caso tenham sido recuperadas.
6. **Quem somos, Convênio e FAQ:** revise conteúdos a serem aprovados pelo cliente.
7. **Celular:** mostre o menu e a barra inferior de contato. Teste a escolha de unidade pela mesma rede local.

**Importante:** um link wa.me pode abrir WhatsApp Web ou o aplicativo. Não é necessário enviar uma mensagem real durante a reunião. O número no cartão deve ser confirmado com a FORP antes do novo QR ser impresso.

## Se o celular não abrir

- Verifique se ambos estão na mesma rede e se o notebook continua executando `npm run apresentar`.
- Confira o IP `Network` no Astro; **não** use `localhost` no navegador do celular.
- Confirme que o firewall do Windows permite conexões privadas à porta 4321; redes de convidados com isolamento de dispositivos podem impedir acesso.
- Se não conseguir rede em comum, apresente o layout mobile usando o modo responsivo do navegador no PC.

**A demonstração não depende de hospedagem.** Nada deve ser publicado antes da aprovação.

## Revisão visual adicional

Execute `npm run visual:verificar` para gerar `RELATORIO_VISUAL_FORP.md` com fotos, marca e posições pendentes antes da reunião.

## Fase 14 — teste adicional de contato

Além de abrir o WhatsApp por unidade, abra `/contato/` no celular e teste os cinco botões **Ligar**. Os telefones continuam os três números já utilizados no site. Confirme com a FORP se cada linha aceita chamadas de voz antes da publicação definitiva. Consulte `ROTEIRO_APRESENTACAO_FINAL.md` para o roteiro consolidado.
