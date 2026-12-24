async function api(path, options) {
  const res = await fetch('/api' + path, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Falha na comunicação com o servidor.');
  return data;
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
  let request = 0;

  async function load() {
    const current = ++request;
    try {
      const params = new URLSearchParams({ q: q.value, category: category.value, sort: sort.value });
      let products = await api('/products?' + params);
      if (current !== request) return; // chegou uma busca mais nova
      if ($('priced').checked) products = products.filter((p) => p.offers.length);
      $('count').textContent = `${products.length} produto(s). ${products.filter((p) => !p.offers.length).length} sem preço.`;
      list.replaceChildren(...products.map((p) => {
        const info = element('div', '');
        const offer = p.offers[0];
        const kind = { real: 'Produto real', referencia: 'Referência, não é oferta', personalizado: 'Personalizado' }[p.type];
        info.append(element('strong', p.name),
          element('div', `${names[p.category] || p.category}. ${kind}.`, 'muted'));
        const price = element('div', offer ? money(offer.priceCents) : 'Sem preço', offer ? 'price' : 'muted');
        if (offer) {
          const more = p.offers.length > 1 ? `, +${p.offers.length - 1} oferta(s)` : '';
          price.append(element('div', `${offer.store}, ${new Date(offer.updatedAt).toLocaleDateString('pt-BR')}${more}`, 'muted'));
          if (offer.freightCents !== null) price.append(element('div', `frete ${money(offer.freightCents)}`, 'muted'));
        }
        const item = element('li', '');
        const actions = element('div', '', 'actions');
        actions.append(button('Pesquisar nas lojas', () => searchStores(p)), button('Editar', () => edit(p.id)), button('Excluir', async () => {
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
        if (file.size > 5 * 1024 * 1024) throw new Error('maior que 5 MB.');
        let data;
        try { data = JSON.parse(await file.text()); } catch { throw new Error('JSON inválido.'); }
        const all = Array.isArray(data) ? data : data?.products ?? data?.produtos;
        const r = { imported: 0, duplicates: [], errors: [] };
        // Lotes de 500: exportações grandes voltam inteiras.
        for (let start = 0; start === 0 || start < (all?.length ?? 0); start += 500) {
          const part = await postJson('/products/import', { products: Array.isArray(all) ? all.slice(start, start + 500) : all });
          r.imported += part.imported;
          r.duplicates.push(...part.duplicates);
          r.errors.push(...part.errors.map((e) => ({ ...e, item: e.item + start })));
        }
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

  for (const el of [q, category, sort, $('priced')]) el.addEventListener('input', load);
  try {
    const groups = { pc: element('optgroup', ''), sim: element('optgroup', '') };
    groups.pc.label = 'PC';
    groups.sim.label = 'Simulador';
    for (const c of await api('/categories')) {
      names[c.id] = c.name;
      groups[c.grp].append(new Option(c.name, c.id));
    }
    category.append(groups.pc, groups.sim);
  } catch { /* load() mostra o erro */ }
  load();
}
