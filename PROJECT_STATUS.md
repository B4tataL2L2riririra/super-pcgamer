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

## Pendente
- H1: validar specs ("750W" gera falsa incompatibilidade; 1e999 vira null; score acima de 100).
- H3: alertas podem ficar antigos; trocar o tipo do projeto mantém itens fora do tipo no total.
- H4: excluir ofertas; limpar loja/frete na lista de compras.
- H6: backup é pela exportação do catálogo e dos projetos.
- H7: catálogo acima de 1 MB ou 1000 itens não pode ser reimportado.
- Imagens não são exibidas; o nível do simulador não influencia recomendações.
- Rotas /api/builder/recalculate e /api/compare não existem.

## Problemas conhecidos
- Renomear um produto desfaz o vínculo com projetos que o usam.
- localStorage não tem bloqueio: gravações no mesmo instante podem se perder.
- Catálogo e projetos dividem o espaço do localStorage; cheio, nada novo é salvo.
- A origem username.github.io é compartilhada entre os seus sites do GitHub Pages.
- Não há catálogo comum entre visitantes.
- Itens sem nome e campos desconhecidos em um projeto são descartados.

## Versão estática
Testada em Chromium por file:// e em hospedagem estática local em subpasta.
Ainda não testada no GitHub Pages real, no Firefox nem no Safari.

## Próxima etapa
H1 (validação de especificações).
