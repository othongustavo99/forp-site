# Implantação do novo site no domínio oficial FORP — não executar nesta fase

**Decisão atual:** apresentar o site pelo `localhost` no notebook e no celular, sem endereço público de teste. Depois de aprovação e contratação, publicar **diretamente** em `https://www.forp.com.br/`.

## Procedimento futuro

1. Identificar o administrador do domínio, registrar e fotografar os registros DNS existentes (A, AAAA, CNAME, MX, TXT, DKIM, DMARC, SPF, além de subdomínios de webmail).
2. Confirmar a hospedagem atual, acessos, dependências do serviço de e-mail e contratos vigentes. **Não cancelar o antigo provedor** antes do inventário e do plano de migração.
3. Fazer backup de todos os arquivos e configurações, inclusive site antigo. Preservar serviços de e-mail no provedor atual, salvo decisão contratual diferente da FORP.
4. Confirmar os dados institucionais, o logotipo, as fotos, o convênio, as NRs e contatos com a equipe FORP.
5. Testar `npm run verify` localmente e depois preparar um build de produção apenas com `PUBLICATION_MODE=production` e `SITE_URL=https://www.forp.com.br`.
6. Configurar TLS/HTTPS, redirecionamento `forp.com.br` → `www.forp.com.br` (ou vice-versa), cabeçalhos, rotas, redirects e sitemap; validar a configuração final de hospedagem.
7. Alterar **somente os registros que controlam o site** conforme o provedor aprovado. Manter inalterados MX, SPF, DKIM, DMARC e demais serviços independentes, salvo alteração expressamente planejada.
8. Testar o site no PC/celular, links, WhatsApp, indexação e principalmente envio/recebimento de e-mails corporativos. Manter uma forma de desfazer o apontamento.
9. Só encerrar serviços antigos quando todos os serviços e e-mails dependentes estiverem funcionando no ambiente aprovado.

Um site Astro estático não oferece webmail. Hospedar o site e administrar caixas de e-mail são serviços diferentes, embora ambos possam depender do mesmo DNS.


> Na Fase 13, o site permanece exclusivamente no localhost até aprovação comercial. O relatório de mídia é gerado por `npm run visual:verificar`.
