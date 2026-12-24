# PC & Sim Racing Builder

Monta PCs gamer e simuladores de corrida: catálogo, compatibilidade, orçamento,
recomendação, comparador, lista de compras e upgrades. Site estático: roda todo no
navegador, sem instalação, sem servidor, sem login e sem APIs externas.

## O que dá para fazer

- **Configuradores:** peças em ordem de montagem, aviso de incompatibilidade antes da escolha
  (com opção de ocultar), lista do que falta, saldo do orçamento e atualização de preço pelo catálogo.
- **Recomendação:** respeita peças mantidas e orçamento, e procura a combinação compatível de maior valor.
  Cada categoria tem uma fatia de referência (no PC, placa de vídeo e processador primeiro); com nota de
  desempenho (`score`, 0 a 100, em qualquer categoria) em dois ou mais produtos, vale a nota, e sem ela
  o preço é só uma aproximação. No simulador, o nível escolhido é um teto e
  câmbio, freio de mão, banco e suportes entram quando a modalidade ou o cockpit pedem e há saldo.
- **Catálogo:** busca por nome, marca e modelo; campos guiados de especificação; várias ofertas por
  produto, com edição, exclusão e histórico de preços.
- **Comparador:** filtro por categoria, só diferenças e menor preço marcado.
- **Lista de compras:** resumo por loja, itens comprados, exportação em JSON ou CSV.
- **Upgrades:** o que cada passo substitui, gasto acumulado, reordenar e marcar como feito.

## Usar

- Pelo link do GitHub Pages; ou
- baixe o projeto, extraia e abra `index.html` no navegador. Nada precisa ser instalado.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie o **conteúdo** desta pasta (o `index.html` deve ficar na raiz do repositório),
   por "Add file → Upload files" ou com Git.
3. Em **Settings → Pages**, escolha "Deploy from a branch", branch `main`, pasta `/ (root)`.
4. Aguarde a publicação e abra `https://SEU_USUARIO.github.io/NOME_DO_REPOSITORIO/`.

## Onde ficam os dados

Tudo fica no navegador de cada visitante (localStorage). Cada pessoa tem o próprio
catálogo e os próprios projetos; nada é compartilhado nem enviado a um servidor.
Limpar os dados do site apaga tudo, então use "Exportar catálogo" e "Exportar todos".
O espaço é limitado (em teste no Chromium, o catálogo parou perto de 8 mil produtos simples).

### Vindo da versão com servidor

Na versão antiga, exporte o catálogo e os projetos. No site novo, importe os dois
(importe o catálogo primeiro). Cada arquivo de importação pode ter até 5 MB (projetos: até 200 por arquivo;
o catálogo é importado em lotes, sem limite de itens além do tamanho).

## Catálogo base compartilhado

`data/catalogo.json` é carregado para todos a cada abertura. Para atualizar, edite o arquivo
no GitHub e faça commit; o Pages publica em alguns minutos (publicação pela pasta `/ (root)`).

- Produtos novos aparecem para todos, sem duplicar os que a pessoa já tem.
- Atualizações só se aplicam a produtos que a pessoa não alterou. Excluídos não voltam.
- Remover um item da base não o apaga de quem já recebeu.
- Para poder renomear depois, dê a cada item um `id` de texto fixo, desde o início.

A importação aceita lista simples ou `{ "products": [...] }`, por exemplo:
`[{ "nome": "CPU X", "categoria": "Processador", "preco": "899,90", "loja": "KaBuM!" }]`

## Pesquisa nas lojas

"Pesquisar nas lojas" abre a busca de cada loja de `data/lojas.json` (`{q}` é o texto pesquisado).
Para incluir uma loja, acrescente uma linha nesse arquivo. O site não consulta preço, estoque nem frete.
Os componentes ficam em `data/catalogo.json`.

## Primeiros passos

1. Os produtos de referência não têm preço. Cadastre os seus em **Catálogo → Novo produto**
   ou importe um JSON.
2. Crie um projeto, defina o orçamento e use os configuradores ou a recomendação.

## Especificações usadas pelas regras

Prefira números sem unidade (`750`). Texto como `"750W"` ou `"8,5 Nm"` também é entendido;
o que não for número conta como dado ausente. Os campos de memória, cooler e consumo são opcionais.

O consumo estimado (só quando a placa de vídeo tem `tdp_w`) soma TDP do processador, TDP da placa
e 100 W para o restante. É uma aproximação, não substitui a recomendação do fabricante.

| Categoria | Campos |
|---|---|
| cpu | socket, score, tdp_w |
| motherboard | socket, memory_type, form_factor, m2_slots, sata_ports, memory_slots, max_memory_gb |
| ram | memory_type, capacity_gb, modules |
| gpu | length_mm, recommended_psu_w, tdp_w, pcie_8pin, pcie_16pin, score, fps_Jogo_1080p |
| psu | watts, pcie_8pin, pcie_16pin |
| case | form_factors (`"mATX,ITX"`), max_gpu_mm, max_cooler_mm |
| cooler | sockets (`"AM4,AM5"`), height_mm, max_tdp_w |
| ssd, storage | interface (`"M.2"` ou `"SATA"`) |
| base-dd, base-belt-gear | quick_release, torque_nm |
| wheel | quick_release |
| cockpit | max_torque_nm |
| equipamentos do simulador | level (`"Básico"` a `"Profissional"`) |

Formato de importação (preços em centavos):

```json
{ "products": [ {
  "name": "Exemplo", "category": "cpu", "type": "personalizado",
  "specs": { "socket": "AM5", "score": 70 },
  "offers": [ { "store": "Minha loja", "priceCents": 100000 } ]
} ] }
```

## Estrutura

| Caminho | Para que serve |
|---|---|
| index.html, css/, js/, vendor/ | o site publicado |
| data/catalogo.json, data/lojas.json | editáveis direto no GitHub, sem comandos |
| backend/, data/categories.json | fonte das regras; gera js/backend.js |
| scripts/build-static.js | gera js/backend.js e vendor/sql-asm.js |
| tests/ | testes automáticos |

## Desenvolvimento (só para alterar o código, Node.js 22.13+)

Necessário apenas após mudar `backend/`, `data/categories.json` ou a versão no `package.json`.
Não edite `js/backend.js` à mão.

    npm ci
    npm run build
    npm test

Aberto do disco (`file://`), o site usa a cópia de `catalogo.json` e `lojas.json` do último build.

## Terceiros

SQLite no navegador por [sql.js](https://github.com/sql-js/sql.js) 1.13.0 (MIT, licença em `vendor/`).

## Limitações conhecidas

- O backup é manual (Configurações → Cópia de segurança). Imagens de produtos não são exibidas.
- Excluir um produto ou mudar sua categoria deixa o item do projeto "fora do catálogo".
- O `localStorage` é limitado e sem bloqueio; gravações simultâneas podem se perder.
- O endereço `usuario.github.io` é compartilhado entre os seus sites do Pages.
- Não há regras para radiadores, saídas de vídeo e largura dos módulos de memória.
- Testado no Chromium; não testado no Firefox nem no Safari.
