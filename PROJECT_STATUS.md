# Status do projeto

## Objetivo
App web local para montar e comparar PCs gamer e simuladores de corrida.
Site estático: projetos e catálogo (SQLite via sql.js) ficam no navegador.

## Estrutura e arquivos importantes
- index.html: leva a docs/index.html (o site)
- docs/: telas, css, js (projects.js: persistência; sync.js: abas)
- docs/js/local-api.js: SQLite no navegador e rotas /api atendidas localmente
- docs/js/backend.js: gerado por "npm run build" a partir de backend/ e data/
- backend/: fonte das regras; server.js só é usado em desenvolvimento e testes
- tests/: npm test; tests/browser/: Python com Playwright

## Concluído
Etapas 1 a 9 do planejamento e as correções abaixo.

### C1: projeto inválido não bloqueia os demais
Leitura individual; o dado inválido é preservado e copiado em "projects_recovery".

### C2: duas abas e respostas atrasadas
Cada tela grava só o que mudou; conflitos pedem escolha; excluído não volta.

### C3: recomendação respeita peças mantidas
Peças marcadas como mantidas entram na compatibilidade e no orçamento.

### Melhorias de funcionalidades e usabilidade (dezembro de 2026)
- H1: especificações com unidade são normalizadas; valor ilegível vira "não verificada"; nota fora de 0 a 100 é ignorada.
- H3: o total conta só o tipo atual (o resto fica guardado); o editor recalcula e mostra os alertas.
- H4: excluir ofertas; loja, frete e link podem ser apagados na lista de compras.
- H7: importação de catálogo em lotes de 500, arquivo de até 5 MB.
- Novas regras opcionais: capacidade e encaixes de memória, TDP do cooler, consumo estimado.
- Nível do simulador limita a recomendação; itens opcionais por modalidade e cockpit.
- Renomear produto atualiza os projetos deste navegador (se a categoria não mudar).
- Telas: ver "O que dá para fazer" no README.

### Balanceamento da recomendação
Antes trocava uma peça por vez a partir da montagem mais barata (não mudava processador e placa-mãe
juntos). Agora há trocas em par e busca com poda, fatias por categoria e penalidade para processador e
placa de vídeo muito desiguais. Os pesos são uma heurística, não medição de desempenho.

## Pendente
- H6: backup é manual (Configurações → Cópia de segurança).
- Imagens de produtos não são exibidas.
- Rotas /api/builder/recalculate e /api/compare não existem.
- Sem regras para radiadores, saídas de vídeo (Triple Screen) e largura de módulos de memória.

## Problemas conhecidos
- Mudar a categoria de um produto, ou excluí-lo, deixa o item do projeto "fora do catálogo".
- Projetos importados de outro navegador não são renomeados junto com o catálogo.
- localStorage não tem bloqueio: gravações no mesmo instante podem se perder.
- Catálogo e projetos dividem o espaço do localStorage; cheio, nada novo é salvo.
- A origem username.github.io é compartilhada entre os seus sites do GitHub Pages.
- Não há catálogo comum entre visitantes.
- Itens sem nome e campos desconhecidos em um projeto são descartados.

## Versão estática
Testada em Chromium por file:// e em hospedagem estática local em subpasta.
Ainda não testada no GitHub Pages real, no Firefox nem no Safari.

## Próxima etapa
Testar no GitHub Pages real, no Firefox e no Safari.
