# PC & Sim Racing Builder

Monte PCs gamer e simuladores de corrida: catálogo, compatibilidade, orçamento,
recomendação, comparador, lista de compras e upgrades. Site estático em HTML, CSS e
JavaScript, com SQLite dentro do navegador (sql.js). Sem instalação, servidor ou login.

## Usar

Abra o link do site, ou dê duplo clique em `index.html` (depois de extrair o ZIP).

## Publicar no GitHub Pages

1. Crie um repositório público no GitHub.
2. Em **Add file → Upload files**, arraste o conteúdo desta pasta (não o ZIP) e confirme.
   O `index.html` precisa ficar na raiz do repositório.
3. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
4. Aguarde a publicação. O endereço aparece na mesma tela:
   `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`

## Primeiros passos

1. Os produtos de referência não têm preço e não são ofertas. Cadastre os seus em
   **Catálogo → Novo produto**, ou importe um JSON.
2. Crie um projeto em **Novo projeto** e defina o orçamento.
3. Use os configuradores, ou **Recomendar ou redistribuir**.

A recomendação usa só produtos com preço.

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

## Onde ficam os dados

- Projetos e catálogo ficam no `localStorage` do navegador de cada visitante. Nada é
  enviado a um servidor e uma pessoa não vê os dados da outra.
- Outro aparelho, navegador ou endereço (arquivo local ou site publicado) começa vazio.
  Limpar os dados do site apaga tudo.
- Cópia de segurança: **Meus projetos → Exportar todos** e **Catálogo → Exportar catálogo**.
  A exportação do catálogo não inclui o histórico de preços.
- Mudanças em `js/backend/data/products.js` só chegam a quem ainda não tem catálogo salvo.

### Vindo da versão com servidor

Na versão antiga, exporte o catálogo e os projetos. Na nova, importe primeiro o catálogo
e depois os projetos. Peças cadastradas por você podem precisar ser selecionadas de novo.

## Testes (só para desenvolvimento)

    npm test                          # Node 22.13+, sem dependências

    pip install playwright && python -m playwright install chromium
    python tests/browser/smoke.py     # MODE=file (padrão) ou MODE=pages
    python tests/browser/c2_abas.py
    python tests/browser/c2_regressao.py
    python tests/browser/c3_manter.py

## Limitações conhecidas

Veja `PROJECT_STATUS.md`.
