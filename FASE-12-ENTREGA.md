# FORP — Fase 12 | Versão candidata à reunião

## Objetivo

Refinar o fluxo central da apresentação comercial e deixar a versão da FORP preparada para demonstração **local** no notebook e em celulares da mesma rede. Nenhuma publicação é realizada. Esta entrega parte da **Fase 11 corrigida**, não da versão anterior com erros de tipos.

## Alterações nesta fase

1. **WhatsApp resiliente:** o acionador flutuante e a barra fixa mobile são links válidos para `/contato/`. Com JavaScript, continuam abrindo a janela de escolha de unidade; sem suporte a `<dialog>` ou sem JS, levam à central de contato normalmente.
2. **Endereço no seletor:** cada uma das cinco localidades também tem acesso a sua ficha de endereço em `/unidades/#...`, sem trocar nem inventar números.
3. **Ajustes mobile:** largura dos cartões, legibilidade e áreas de toque na janela de WhatsApp, incluindo telas pequenas.
4. **Verificações adicionais:** pré-validação e auditoria de HTML exigem os links de reserva e os cinco atalhos de endereço.
5. **Conferência para a reunião:** `npm run reuniao:verificar` reúne a validação técnica e mostra presença do logotipo, fotos reais, versões WebP e itens que a FORP deve aprovar.
6. **Documentação:** removido o guia desnecessário de hospedagem temporária. A apresentação segue somente em localhost.

## Instalação sem perder imagens

Este ZIP contém o projeto completo **sem as fotografias originais do cliente**. Se você recuperou as fotos ou o logo na Fase 11, **copie primeiro** para a nova pasta:

- `public/images/originais/`
- `public/images/otimizadas/` (opcional, pois podem ser regeneradas)
- `public/images/marca/` (se existir)

O arquivo `src/data/brandManifest.json` e os arquivos `src/data/downloadedPhotos.json` e `src/data/optimizedPhotos.json` são gerados/atualizados pelos comandos abaixo. **Não copie manifestos antigos isoladamente sem os arquivos de imagem correspondentes.**

```powershell
npm ci
npm run fotos:reindexar
npm run marca:forp
npm run reuniao:verificar
npm run apresentar
```

**Se você ainda não recuperou as fotos:** use `npm run fotos:forp` no lugar de `fotos:reindexar`. O download de marca é opcional: se o site da FORP bloquear, permanece a marca vetorial de reserva. Se o comando de marca falhar, é possível continuar a validação: o logo oficial não é requisito para o funcionamento local, mas é uma pendência de aprovação visual.

## Teste essencial

1. No computador, abra `http://localhost:4321/`. Navegue por home, serviços e unidades.
2. No catálogo, pesquise `PCMSO`, `PGR` e `NR 35`. Escolha um serviço, clique em **Solicitar orientação** e escolha uma unidade.
3. No botão flutuante de WhatsApp, confira os cinco destinos e o atalho **Endereço** ao lado de cada um.
4. No celular, use o endereço IP `Network` indicado no terminal do Astro, desde que ambos estejam no mesmo Wi-Fi.
5. Abra a janela de WhatsApp na barra inferior. Teste a abertura do endereço e, se for apropriado, clique em um destino WhatsApp de teste para verificar o redirecionamento, **sem enviar mensagem real durante a demonstração**.
6. Faça uma conferência visual com o logotipo e as fotos carregadas; a falta de fotos não impede o uso, mas exige curadoria antes da publicação final.

## Critérios para publicar futuramente

A aprovação comercial da FORP deve abranger logo e fotos, conteúdo técnico, Convênio FORP, contatos, endereços, política de privacidade e autorização da migração. A alteração do DNS do domínio requer cópia e preservação dos registros de e-mail (MX/SPF/DKIM/DMARC) e plano de reversão.

## Validação neste ambiente

Foram executados `npm run preflight`, verificações de sintaxe de scripts, consistência do projeto e integridade do ZIP. A compilação Astro completa só poderá ser confirmada após `npm ci` em um ambiente com Node >=22.23.4 e dependências nativas compatíveis. A execução no Windows do comando `npm run reuniao:verificar` é a etapa decisiva.
