async function api(path, options) {
  return (await localServer.request(path, options)).data;
}

const money = (cents) => (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// textContent em tudo: dado importado nunca vira HTML.
function element(tag, text, className = '') {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = className;
  return el;
}

async function initCatalog() {
  const $ = (id) => document.getElementById(id);
  const [q, category, sort, files, report, list] =
    ['q', 'category', 'sort', 'files', 'report', 'list'].map($);
  const names = {};
  const edit = (id) => { storage.set('editProduct', id); location.hash = 'produto'; };
  $('new').addEventListener('click', () => edit(''));
  $('export-catalog').addEventListener('click', async (event) => {
    event.preventDefault();
    try {
      const link = element('a', '');
      link.href = URL.createObjectURL(new Blob([JSON.stringify(await api('/products/export'))], { type: 'application/json' }));
      link.download = 'catalogo.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    } catch (error) { report.textContent = error.message; }
  });
  let request = 0;

  async function load() {
    const current = ++request;
    try {
      const params = new URLSearchParams({ q: q.value, category: category.value, sort: sort.value });
      const products = await api('/products?' + params);
      if (current !== request) return; // chegou uma busca mais nova
      list.replaceChildren(...products.map((p) => {
        const info = element('div', '');
        const offer = p.offers[0];
        const kind = { real: 'Produto real', referencia: 'Referência, não é oferta', personalizado: 'Personalizado' }[p.type];
        info.append(element('strong', p.name),
          element('div', `${names[p.category] || p.category}. ${kind}.`, 'muted'));
        const price = element('div', offer ? money(offer.priceCents) : 'Sem preço', offer ? 'price' : 'muted');
        if (offer) price.append(element('div', `${offer.store}, ${new Date(offer.updatedAt).toLocaleDateString('pt-BR')}`, 'muted'));
        const item = element('li', '');
        const actions = element('div', '', 'actions');
        actions.append(button('Editar', () => edit(p.id)), button('Excluir', async () => {
          if (!confirm(`Excluir "${p.name}" do catálogo?`)) return;
          try { await api('/products/' + p.id, { method: 'DELETE' }); load(); }
          catch (error) { report.textContent = error.message; }
        }));
        item.append(info, price, actions);
        return item;
      }));
      if (!products.length) list.append(element('li', 'Nenhum produto. Importe um arquivo JSON ou mude os filtros.'));
    } catch (error) {
      list.replaceChildren(element('li', error.message));
    }
  }

  files.addEventListener('change', async () => {
    const lines = [];
    for (const file of files.files) {
      try {
        if (file.size > 1024 * 1024) throw new Error('maior que 1 MB.');
        let body;
        try { body = JSON.stringify(JSON.parse(await file.text())); } catch { throw new Error('JSON inválido.'); }
        const r = await api('/products/import', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
        lines.push(`${file.name}: ${r.imported} importados, ${r.duplicates.length} duplicados, ${r.errors.length} com erro.`);
        for (const e of r.errors) lines.push(`Item ${e.item}: ${e.message}`);
      } catch (error) {
        lines.push(`${file.name}: ${error.message}`);
      }
    }
    report.replaceChildren(...lines.map((line) => element('div', line)));
    files.value = '';
    load();
  });

  for (const el of [q, category, sort]) el.addEventListener('input', load);
  try {
    for (const c of await api('/categories')) {
      names[c.id] = c.name;
      category.append(new Option(c.name, c.id));
    }
  } catch { /* load() mostra o erro */ }
  load();
}
