# PC & Sim Racing Builder

Monta PCs gamer e simuladores de corrida: catálogo, compatibilidade, orçamento,
recomendação, comparador, lista de compras e upgrades. Site estático: roda todo no
navegador, sem instalação, sem servidor, sem login e sem APIs externas.

## Usar

- Pelo link do GitHub Pages; ou
- baixe o projeto, extraia e abra `index.html` no navegador.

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
(importe o catálogo primeiro). Cada arquivo de importação pode ter no máximo 1 MB
e o de catálogo, 1000 produtos.

## Primeiros passos

1. Os produtos de referência não têm preço. Cadastre os seus em **Catálogo → Novo produto**
   ou importe um JSON.
2. Crie um projeto, defina o orçamento e use os configuradores ou a recomendação.

## Especificações usadas pelas regras

Números sem unidade (`750`, não `"750W"`).

| Categoria | Campos |
|---|---|
| cpu | socket, score |
| motherboard | socket, memory_type, form_factor, m2_slots, sata_ports |
| ram | memory_type |
| gpu | length_mm, recommended_psu_w, pcie_8pin, pcie_16pin, score, fps_Jogo_1080p |
| psu | watts, pcie_8pin, pcie_16pin |
| case | form_factors (`"mATX,ITX"`), max_gpu_mm, max_cooler_mm |
| cooler | sockets (`"AM4,AM5"`), height_mm |
| ssd, storage | interface (`"M.2"` ou `"SATA"`) |
| base-dd, base-belt-gear | quick_release, torque_nm |
| wheel | quick_release |
| cockpit | max_torque_nm |

Formato de importação (preços em centavos):

```json
{ "products": [ {
  "name": "Exemplo", "category": "cpu", "type": "personalizado",
  "specs": { "socket": "AM5", "score": 70 },
  "offers": [ { "store": "Minha loja", "priceCents": 100000 } ]
} ] }
```

## Desenvolvimento (opcional, Node.js 22.13+)

O site publicado está em `docs/`. A lógica de `backend/` e os dados de `data/` são
empacotados em `docs/js/backend.js` e executados no navegador.

    npm ci
    npm run build   # obrigatório após mudar backend/ ou data/
    npm test

Mudanças em `data/products.json` valem só para quem ainda não tem catálogo salvo.

Testes de navegador (Python com Playwright):

    pip install playwright && python -m playwright install chromium
    python tests/browser/estatico.py
    python tests/browser/c2_abas.py
    python tests/browser/c2_regressao.py
    python tests/browser/c3_manter.py

## Terceiros

SQLite no navegador por [sql.js](https://github.com/sql-js/sql.js) 1.13.0 (licença MIT em
`docs/vendor/`).

## Limitações conhecidas

Veja `PROJECT_STATUS.md`.
