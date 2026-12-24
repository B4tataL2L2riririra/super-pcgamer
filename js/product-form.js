async function initProduct() {
  const message = byId('message'), saveButton = byId('save');
  let id = Number(storage.get('editProduct', '')) || 0;
  const fields = ['name', 'brand', 'model', 'category', 'type', 'description'];
  let product = { type: 'personalizado', specs: {}, offers: [] };
  const category = byId('category');
  try {
    for (const c of await api('/categories')) category.append(new Option(c.name, c.id));
    if (id) product = await api('/products/' + id);
  } catch (error) { message.textContent = error.message; return; }
  if (!saveButton.isConnected) return; // a pessoa já saiu desta tela
  for (const f of fields) if (product[f]) byId(f).value = product[f];
  byId('specs').value = JSON.stringify(product.specs, null, 1);

  // Campos guiados e JSON mostram os mesmos dados.
  const guided = byId('guided');
  const readSpecs = () => {
    try {
      const value = JSON.parse(byId('specs').value || '{}');
      return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
    } catch { return null; }
  };
  function paintSpecs() {
    const specs = readSpecs();
    guided.replaceChildren(...(SPEC_FIELDS[category.value] ?? []).map((key) => {
      const field = document.createElement(key === 'level' ? 'select' : 'input');
      if (key === 'level') {
        field.append(new Option('Não informado', ''), ...Object.values(LEVELS).map((l) => new Option(l, l)));
        if (specs?.level && !Object.values(LEVELS).includes(specs.level)) field.append(new Option(specs.level, specs.level));
      } else field.placeholder = SPEC_HINTS[key] ?? 'Somente número';
      field.value = specs?.[key] ?? '';
      field.disabled = !specs;
      field.dataset.spec = key;
      field.addEventListener('input', () => {
        const next = readSpecs();
        if (!next) return;
        const text = field.value.trim();
        if (!text) delete next[key];
        else next[key] = /^\d+([.,]\d+)?$/.test(text) && key !== 'quick_release' ? Number(text.replace(',', '.')) : text;
        byId('specs').value = JSON.stringify(next, null, 1);
      });
      const label = element('label', specLabel(key));
      label.append(field);
      return label;
    }));
  }
  category.addEventListener('change', paintSpecs);
  byId('specs').addEventListener('change', paintSpecs);
  paintSpecs();

  const fill = (offer) => {
    byId('store').value = offer.store;
    byId('price').value = offer.priceCents / 100;
    byId('freight').value = offer.freightCents === null ? '' : offer.freightCents / 100;
    byId('url').value = offer.url;
  };
  if (product.offers[0]) fill(product.offers[0]);
  const stores = byId('stores'); // sem esperar: o botão Salvar não pode demorar a responder
  api('/stores').then((all) => stores.append(...all.map((s) => new Option(s.name))), () => {});

  async function paintOffers() {
    const box = byId('offers'), history = byId('history');
    if (!id) return;
    try {
      const [current, past] = await Promise.all([api('/offers/' + id), api('/history/' + id)]);
      if (!box.isConnected) return;
      const line = (o) => `${o.store}: ${money(o.priceCents)}, frete ${o.freightCents === null ? 'não informado' : money(o.freightCents)}`;
      const day = (d) => new Date(d).toLocaleDateString('pt-BR');
      box.replaceChildren(...(current.length ? [element('h2', 'Ofertas cadastradas')] : []), ...current.map((o) => {
        const row = element('div', '', 'offer');
        const actions = element('div', '', 'actions');
        actions.append(button('Editar oferta', () => { fill(o); byId('price').focus(); }),
          button('Excluir oferta', async () => {
            if (!confirm(`Excluir a oferta de ${o.store}?`)) return;
            try {
              await api('/offers/' + o.id, { method: 'DELETE' });
              if (byId('store').value === o.store) for (const f of ['store', 'price', 'freight', 'url']) byId(f).value = '';
              message.textContent = 'Oferta excluída.';
              paintOffers();
            } catch (error) { message.textContent = error.message; }
          }));
        row.append(element('span', `${line(o)}. Atualizada em ${day(o.updatedAt)}.`), actions);
        return row;
      }));
      history.hidden = !past.length;
      history.lastElementChild.replaceChildren(...past.map((o) => element('li', `${day(o.recordedAt)}, ${line(o)}`)));
    } catch (error) { message.textContent = error.message; }
  }
  paintOffers();

  const send = (method, path, body) => api(path, { method,
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

  byId('save').addEventListener('click', async () => {
    let saved = false;
    try {
      let specs;
      try { specs = JSON.parse(byId('specs').value || '{}'); }
      catch { throw new Error('Especificações: JSON inválido.'); }
      if (byId('price').value !== '' && !byId('store').value.trim()) throw new Error('Informe a loja para salvar o preço.');
      const before = id ? { name: product.name, category: product.category } : null;
      const body = { ...Object.fromEntries(fields.map((f) => [f, byId(f).value])), specs, image: product.image || '' };
      const result = await send(id ? 'PUT' : 'POST', id ? '/products/' + id : '/products', body);
      id = result.id;
      storage.set('editProduct', id); // salvar de novo atualiza, não duplica
      saved = true;
      if (before && before.category === result.category) renameProduct(id, before.name, result.name);
      product = result;
      if (byId('price').value !== '') {
        await send('POST', '/offers', { productId: id, store: byId('store').value,
          priceCents: toCents(byId('price').value), url: byId('url').value,
          freightCents: byId('freight').value === '' ? null : toCents(byId('freight').value) });
      }
      message.textContent = 'Produto salvo.';
      paintSpecs();
      paintOffers();
    } catch (error) {
      message.textContent = (saved ? 'Produto salvo, mas a oferta não: ' : '') + error.message;
    }
  });
}
