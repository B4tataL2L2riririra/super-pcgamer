# Status do projeto

## Objetivo
Site estático para montar e comparar PCs gamer e simuladores de corrida (GitHub Pages ou index.html).
Projetos e catálogo ficam no navegador.

## Estrutura
- index.html, css/, js/ (telas; projects.js: persistência; sync.js: abas)
- js/backend/: serviços, rotas locais (local-api.js), banco (database/db.js) e dados iniciais
- vendor/: sql.js (SQLite em JavaScript)
- tests/: npm test; tests/browser/: Python com Playwright

## Concluído
Etapas 1 a 9 do planejamento e as correções abaixo.

### C1: projeto inválido não bloqueia os demais
Leitura individual; o dado inválido é preservado e copiado em "projects_recovery".

### C2: duas abas e respostas atrasadas
Cada tela grava só o que mudou; conflitos pedem escolha; excluído não volta.

### C3: recomendação respeita peças mantidas
Peças marcadas como mantidas entram na compatibilidade e no orçamento.

## Pendente
- H1: validar specs ("750W" gera falsa incompatibilidade; 1e999 vira null; score acima de 100).
- H3: alertas podem ficar antigos; trocar o tipo do projeto mantém itens fora do tipo no total.
- H4: excluir ofertas; limpar loja/frete na lista de compras.
- H6: backup completo do banco (hoje há exportação JSON, sem histórico de preços).
- H7: catálogo acima de 1 MB ou 1000 itens não pode ser reimportado.
- Imagens não são exibidas; o nível do simulador não influencia recomendações.
- Rotas /api/builder/recalculate e /api/compare não existem.

## Problemas conhecidos
- Renomear um produto desfaz o vínculo com projetos que o usam.
- localStorage não tem bloqueio: gravações no mesmo instante podem se perder.
- localStorage tem cota (cerca de 5 MB); ao encher, o app avisa e não grava.
- Itens sem nome e campos desconhecidos em um projeto são descartados.

## Próxima etapa
H1 (validação de especificações).
