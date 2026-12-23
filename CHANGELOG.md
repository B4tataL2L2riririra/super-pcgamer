# Changelog

## Versão estática (GitHub Pages)
- Express substituído por rotas locais; SQLite roda no navegador (sql.js) e é salvo no localStorage.
- Funciona por index.html (file://) e em subpasta no GitHub Pages.
- Serviços de catálogo, compatibilidade, desempenho e recomendação sem mudanças de lógica.

## 0.1.0 — preparação para publicação
- README reescrito, .gitignore revisado, PROJECT_STATUS atualizado.
- Removidos o banco local vazio e marcadores de pasta redundantes.
- Nenhuma mudança no código da aplicação.

## C1: projeto inválido não bloqueia mais os outros
- Causa: um erro em clean() interrompia o .map() de loadProjects() inteiro.
- loadProjects() lê projeto por projeto; os inválidos continuam na chave "projects"
  e ganham cópia em "projects_recovery".
- Texto ilegível é copiado antes de ser substituído; sem a cópia, nada é gravado.
- Projeto válido sem id passa a ter id estável.
- "Meus projetos" avisa e permite baixar os dados de recuperação.

## C2: duas abas e respostas atrasadas não sobrescrevem mais o projeto
- Causa: cada tela regravava o projeto inteiro a partir de uma cópia antiga.
- openDraft() grava só o que a tela mudou; saveProject() foi removida.
- Conflitos ficam visíveis com escolha manual; projeto excluído não volta.
- Telas atualizam pelo evento "storage"; respostas atrasadas são descartadas.

## C3: a recomendação respeita as peças mantidas
- Peças do projeto vêm marcadas como mantidas; só as desmarcadas podem ser substituídas.
- As mantidas entram na compatibilidade e no orçamento.
- A busca encontra a combinação compatível mais barata, não apenas a primeira.

## Base 0.1.0
- Catálogo, projetos, configuradores de PC e simulador, orçamento e recomendação,
  comparador, lista de compras e upgrades.
