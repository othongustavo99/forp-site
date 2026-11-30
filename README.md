# FORP — Site institucional · Fase 14

Site institucional estático desenvolvido em **Astro + TypeScript + CSS**. A versão foi **aprovada pela FORP** e está preparada para implantação definitiva no domínio oficial. A publicação e a migração do DNS ainda precisam ser concluídas.

A estrutura mantém **11 páginas institucionais**, **30 serviços**, **5 localidades** e **3 números de atendimento**. Na Fase 14 foram incluídos links de ligação telefônica além do WhatsApp, revisão da página de privacidade e auditoria do conteúdo público.

## Atualizar uma versão da Fase 13 (recomendado)

Faça backup e extraia `FORP_Fase_14_Somente_Alteracoes.zip` na raiz do projeto, substituindo os arquivos correspondentes. A atualização não modifica as pastas locais com fotografias ou marca da FORP.

```powershell
npm run checar:apresentacao
npm run apresentar
```

## Instalar o projeto completo

Extraia `FORP_Site_Fase_14.zip` e abra a pasta no VS Code. Se tiver recuperado fotos e logo nas fases anteriores, copie para esta versão `public/images/originais/` e `public/images/marca/`. Copie também `src/data/brandManifest.json` **caso já contenha a referência correta ao logo oficial**; alternativamente, execute `npm run marca:forp` para recriar o manifesto.

```powershell
npm ci
npm run fotos:reindexar
npm run checar:apresentacao
npm run visual:verificar
npm run apresentar
```

Se ainda não tiver as fotos, `npm run fotos:forp` tenta obtê-las da hospedagem atual; exige acesso à internet. Quando uma foto local está ausente, o site apresenta a ilustração de reserva.

## Acesso durante a reunião

No notebook: `http://localhost:4321/`. No celular: mesma rede Wi-Fi, usando o endereço de rede mostrado no terminal ou por `npm run rede`. O servidor local deve permanecer em execução. Pode ser necessário permitir o Node.js na rede privada do Windows.

## Comandos principais

| Comando | O que faz |
|---|---|
| `npm run apresentar` | Inicia o servidor para a rede local |
| `npm run checar:apresentacao` | Pré-validação, análise Astro, build, testes de navegação, auditoria de aprovação e status de marca/fotos |
| `npm run visual:verificar` | Recria `RELATORIO_VISUAL_FORP.md` com pendências de imagens e marca |
| `npm run fotos:reindexar` | Indexa e otimiza fotos já armazenadas no projeto |
| `npm run fotos:forp` | Tenta recuperar fotografias publicadas no site atual |
| `npm run marca:forp` | Tenta obter a marca original |
| `npm run rede` | Mostra os endereços locais de acesso |

## Documentação

- `FASE-14-ENTREGA.md`: alterações e instalação.
- `ROTEIRO_APRESENTACAO_FINAL.md`: demonstração para a FORP.
- `CHECKLIST_APROVACAO_FORP.md`: informações pendentes da aprovação do cliente.
- `PLANO_DOMINIO_OFICIAL.md`: procedimento de implantação com preservação do webmail.
- `PUBLICACAO_CLOUDFLARE.md`: configuração do GitHub, Workers Builds e sequência segura de migração.

**Importante:** nada foi publicado ou alterado em `forp.com.br`. A troca do site só deverá ocorrer após aprovação e com inventário de DNS e e-mails existentes. A política de privacidade e as informações comerciais dependem da validação da própria FORP antes da publicação.
