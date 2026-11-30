# FASE 01 — Entrega inicial da FORP

1. Descompactar ZIP em pasta própria **fora** do projeto da Frequência40.
2. Abrir a pasta no VS Code; `npm ci`, `npm run dev` e visitar `http://localhost:4321`.
3. Conferir o botão verde de WhatsApp em todas as páginas e a página `/contato/`.
4. Checar no celular os 5 destinos de atendimento.
5. Fazer commit desse repositório FORP, sem misturar com o da Frequência40.
6. **Não publicar no domínio atual nem imprimir o QR enquanto o projeto não estiver validado.**

**Próxima etapa:** refinamento visual com imagens oficiais FORP, revisão de conteúdo e ajustes solicitados após seu teste.

**Bloqueio de QA nesta entrega:** o ambiente de montagem contém as dependências Windows do ZIP da Frequência40; o Astro 7 usa bindings nativos por plataforma. Por isso a compilação final de produção deve ser verificada com `npm ci` no Windows ou em CI Linux com acesso ao registro npm. A ausência desse binding no ambiente de montagem não indica, por si só, defeito do projeto.
