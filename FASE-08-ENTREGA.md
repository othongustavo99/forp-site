# FORP — Fase 08 | Galeria de fotos, curadoria e otimização mobile

## O que foi implementado

1. **Fotografias responsivas, sem terceiros em tempo de execução:** o novo comando `npm run fotos:otimizar` cria arquivos `.webp` com larguras de até **480, 960 e 1600 px**, sem aumentar a resolução do arquivo de origem. O site seleciona automaticamente a variante adequada com `srcset` e `sizes`. Mantém as fotos originais intactas.
2. **Galeria navegável por unidade:** quando existem fotografias locais de Cambuí, Monte Verde ou Bragança Paulista, o visitante pode abrir a galeria em tela ampliada, navegar com botões ou setas do teclado e fechar com Esc. O modal funciona também no celular. Camanducaia e Joanópolis seguem sem galeria até receberem fotos identificadas para essas unidades.
3. **Curadoria simples:** em `src/data/photoSelection.ts`, estão centralizados a fotografia escolhida e o ponto de enquadramento (`position`) da capa, do institucional, da área de saúde e dos três serviços. A escolha atual é provisória e pode ser ajustada depois de visualizar as fotos locais.
4. **Painel local de revisão:** `npm run fotos:revisar` gera `material-para-aprovacao/PAINEL_FOTOS_FORP.html` para avaliar as imagens disponíveis no computador sem publicar esse painel na internet.
5. **Migração segura da Fase 7:** `npm run fotos:reindexar` reconhece arquivos já copiados para `public/images/originais/`, atualiza a relação de fotos **sem fazer downloads** e em seguida gera as versões otimizadas.
6. **Auditoria:** novas verificações de nomes, caminhos, integridade e tamanho das versões WebP; preservadas as checagens de serviços, contatos e rotas.

## Instalação: há duas situações

### A) Você já tem as fotos da Fase 7

- Extraia o ZIP da Fase 8 em uma pasta nova, por exemplo `forp-site-fase-08`. **Não apague ainda a pasta anterior.**
- Copie **a pasta inteira** `public/images/originais/` do projeto da Fase 7 para o mesmo caminho na Fase 8. Não precisa copiar o JSON antigo.
- No terminal da nova pasta:

```powershell
npm ci
npm run fotos:reindexar
npm run fotos:status
npm run fotos:revisar
npm run verify
npm run apresentar
```

### B) Você ainda não conseguiu baixar as fotos

No terminal da Fase 8, conectado à internet:

```powershell
npm ci
npm run fotos:forp
npm run fotos:status
npm run fotos:revisar
npm run verify
npm run apresentar
```

**Importante:** `npm run fotos:forp` busca as URLs públicas já catalogadas pela Fase 7. Se alguma estiver indisponível, o projeto mantém o SVG de reserva; a ausência de fotos não quebra o site. Para melhorar a qualidade, prefira sempre os arquivos oficiais obtidos diretamente com a FORP.

## Revisão visual

1. Abra `http://localhost:4321/` no notebook. Observe o enquadramento do hero e o carregamento das fotos.
2. Abra `/unidades/`, clique nas fotos e navegue entre elas, inclusive no celular na mesma rede.
3. Execute `npm run fotos:revisar` e abra o HTML que ele gerou (na pasta `material-para-aprovacao`).
4. Para trocar a foto de capa, use um identificador existente em `scripts/fotos-forp-fontes.json` e edite `src/data/photoSelection.ts`. Reinicie o servidor Astro após alterar o catálogo de arquivos.
5. Para confirmar que a imagem real aparece, execute `npm run fotos:status`: o item deve apresentar versões WebP. Se estiver pendente, verá a ilustração local de reserva.

## Limites e pendências

- **O ZIP não inclui as fotografias originais**, porque a hospedagem Wix não permitiu recuperá-las deste ambiente. A fase contém o fluxo para copiá-las e otimizá-las no seu Windows. Nenhuma fotografia foi inventada.
- Não consegui executar `astro check`, `astro build` nem o processamento Sharp completo neste ambiente Linux: o Node disponível é inferior ao requisito do Astro e as dependências nativas instaladas são da plataforma Windows. As verificações sem essas dependências foram aprovadas. Confirme `npm run verify` no seu computador.
- O logotipo vetorial ainda é uma reconstrução provisória. Antes de publicar, peça o arquivo oficial à FORP e aprove os textos, fotografias, nomes e endereços.
- **Nenhum deploy, DNS, webmail ou hospedagem foi alterado.** A demonstração segue 100% local até a aprovação; a publicação definitiva ocorrerá somente no domínio oficial.
