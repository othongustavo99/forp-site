# FORP — Entrega da Fase 09

## Objetivo

Aproximar o site da versão de apresentação final, mantendo todas as etapas anteriores e o fluxo **localhost → aprovação → domínio oficial**. Não existe hospedagem temporária configurada, e nada foi alterado em DNS, webmail ou servidor da FORP.

## Novidades

1. **Página /convenio-forp/**: criada para apresentar o programa destacado no site original. Explica como solicitar condições e evita prometer benefícios, preços ou escopo ainda não aprovados. Usa informações do site original, incluindo a inspeção documental para conveniados, sujeitas à revisão da equipe FORP.
2. **Seção Conveniado FORP na home:** uma apresentação visual personalizada e dois acessos comerciais, integrada à identidade verde, branca e terracota do site.
3. **Assunto preservado no WhatsApp:** ao escolher “Conhecer convênio”, a página de contato e o seletor global incluem o assunto “Conveniado FORP” na mensagem de atendimento da unidade escolhida. Os assuntos continuam validados por uma lista conhecida; texto arbitrário da URL não entra nas mensagens.
4. **Textos institucionais revisados:** missão, visão e valores reescritos seguindo o conteúdo público do site da FORP, sem alegar números ou certificações não informados.
5. **Instagram oficial:** novo bloco convidando o visitante a acompanhar as publicações no perfil já indicado no projeto. Não há feed externo pesado nem rastreadores de redes sociais incorporados.
6. **Navegação:** link do convênio no menu desktop/mobile e no rodapé. Em telas intermediárias o menu passa para a versão compacta para evitar sobreposição.
7. **Acessibilidade e organização:** o seletor de WhatsApp devolve foco ao botão de origem após o fechamento; roteiros e auditorias incluem a nova rota.
8. **Documentação limpa:** o guia antigo de hospedagem temporária foi retirado do pacote ativo para corresponder à sua decisão de demonstrar apenas no localhost.

## Instalação no VS Code (Windows)

O ZIP contém todos os arquivos do site. Faça backup da Fase 8 e extraia a Fase 9 em uma pasta nova.

**Se você já tem as fotos reais no computador**, copie da pasta antiga para a nova:

- `public/images/originais/` — pasta completa com as fotografias originais.

Execute no terminal da nova pasta:

```powershell
npm ci
npm run fotos:reindexar
npm run checar:apresentacao
npm run apresentar
```

Se **não** houver fotos originais na fase anterior, use `npm run fotos:forp` no lugar de `npm run fotos:reindexar` (precisa de acesso à internet). Se o site original deixar algum arquivo indisponível, a ilustração local continua funcionando.

**Computador:** `http://localhost:4321/`  
**Celular na mesma rede:** `http://IP-DO-NOTEBOOK:4321/` (`npm run rede` mostra o IP).

## Checklist de demonstração

- [ ] Home: conferir seção **Conveniado FORP** e o bloco Instagram.
- [ ] Menu: abrir **Convênio**, Serviços, Unidades e Contato.
- [ ] Convênio: clicar em **Consultar condições do convênio**.
- [ ] Contato: selecionar qualquer unidade e observar o assunto da mensagem gerada (sem enviá-la durante o teste, salvo autorização).
- [ ] Catálogo: pesquisar `PCMSO`, `PGR` e `NR 35` e abrir os detalhes.
- [ ] Fotos: confirmar `npm run fotos:status` e galeria real quando disponível.
- [ ] Abrir no telefone pela rede Wi-Fi e testar o menu compacto, os botões e a barra inferior.
- [ ] Validar com a FORP as informações do convênio antes de fechar a versão oficial.

## Validação desta entrega

O pré-teste estático (`node scripts/audit-source.mjs`) e os testes de sintaxe dos scripts podem ser executados sem dependências nativas. **A compilação completa (`npm run checar:apresentacao`) deve ser confirmada no Windows do usuário**, porque este ambiente tem Node abaixo do requisito do Astro e módulos nativos de outra plataforma.

## Pendências para publicação oficial

- Substituir a reconstrução provisória do logotipo pelo arquivo vetorial oficial, quando entregue pela FORP.
- Concluir a seleção e aprovação das fotografias originais (que são armazenadas localmente, mas **não estão dentro deste ZIP**).
- Conferir com a FORP todos os textos, os contatos das cinco localidades, os dados do convênio e os serviços técnicos.
- Verificar registros DNS, e-mails e hospedagem anterior antes da mudança direta para `www.forp.com.br`. Nunca cancelar o provedor antigo antes desse inventário.

Site original de referência editorial: `https://www.forp.com.br/` (consultado em 16/11/2026).
