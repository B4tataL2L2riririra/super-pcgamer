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
  const offer = product.offers[0];
  if (offer) {
    byId('store').value = offer.store;
    byId('price').value = offer.priceCents / 100;
    byId('freight').value = offer.freightCents === null ? '' : offer.freightCents / 100;
    byId('url').value = offer.url;
  }

  const send = (method, path, body) => api(path, { method,
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

  byId('save').addEventListener('click', async () => {
    let saved = false;
    try {
      let specs;
      try { specs = JSON.parse(byId('specs').value || '{}'); }
      catch { throw new Error('Especificações: JSON inválido.'); }
      const body = { ...Object.fromEntries(fields.map((f) => [f, byId(f).value])), specs, image: product.image || '' };
      const result = await send(id ? 'PUT' : 'POST', id ? '/products/' + id : '/products', body);
      id = result.id;
      storage.set('editProduct', id); // salvar de novo atualiza, não duplica
      saved = true;
      if (byId('price').value !== '') {
        await send('POST', '/offers', { productId: id, store: byId('store').value,
          priceCents: toCents(byId('price').value), url: byId('url').value,
          freightCents: byId('freight').value === '' ? null : toCents(byId('freight').value) });
      }
      message.textContent = 'Produto salvo.';
    } catch (error) {
      message.textContent = (saved ? 'Produto salvo, mas a oferta não: ' : '') + error.message;
    }
  });
}
