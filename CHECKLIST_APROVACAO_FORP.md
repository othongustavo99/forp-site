# Checklist de aprovação FORP — Fase 13

## Conferência técnica e visual (localhost)

- [ ] `npm run checar:apresentacao` concluído no Windows.
- [ ] `npm run visual:verificar` gerou `RELATORIO_VISUAL_FORP.md`; pendências compreendidas.
- [ ] Home: texto, composição da imagem, carregamento e botões conferidos em desktop e celular.
- [ ] Três especialidades: fotos correspondem ao serviço, sem recorte prejudicial.
- [ ] Galeria: abertura, gesto de deslizar, botão fechar e foco pelo teclado testados.
- [ ] Catálogo: PCMSO, PGR, NR 35 e links para os respectivos detalhes testados.
- [ ] WhatsApp: cada unidade encaminha ao telefone e mensagem corretos.
- [ ] Cartões das cinco localidades: endereços, fotos e mapas verificados.
- [ ] Tela pequena (até 375 px): sem barras horizontais, cortes ou botões encobertos.

## Aprovação comercial pela FORP

- [ ] Marca institucional original em alta resolução confirmada.
- [ ] Fotografias e autorização de uso conferidas pela direção.
- [ ] Textos institucionais, missão, visão, valores e Conveniado FORP validados.
- [ ] Os 30 serviços e suas descrições validados pela equipe técnica.
- [ ] Contatos, horários (se exibidos), endereços e unidades revisados.
- [ ] Política de privacidade e dados do controlador revisados.
- [ ] Aprovação expressa para publicar o novo site recebida.

## Migração futura

- [ ] Acesso à hospedagem antiga, registrador e DNS confirmado.
- [ ] Backup do site atual e plano de retorno preparados.
- [ ] Registros de e-mail (MX/SPF/DKIM/DMARC etc.) inventariados e preservados.
- [ ] Build de produção aprovado no endereço oficial.
- [ ] QR Code único aponta para `https://www.forp.com.br/contato/` **após** publicação.

**Status:** versão para apresentação no localhost. Nenhuma mudança de DNS, hospedagem ou webmail é feita pelos comandos desta fase.


## Fase 14 — última verificação
- [ ] Testar o botão **Ligar** nas cinco unidades de `/contato/` em um celular real.
- [ ] Conferir que os três números atuais ainda são os corretos para ligação e WhatsApp.
- [ ] Revisar e aprovar a página de privacidade com a FORP antes do domínio oficial.
- [ ] Executar `npm run checar:apresentacao` e `npm run visual:verificar`.
- [ ] Apresentar apenas via localhost até aprovação, sem mexer no DNS ou webmail.
