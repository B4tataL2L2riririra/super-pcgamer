// Pesquisa manual nas lojas de data/lojas.json. O site não consulta preços, estoque nem frete.
async function searchStores(product) {
  document.getElementById('stores-dialog')?.remove();
  const dialog = element('dialog', '', 'panel');
  dialog.id = 'stores-dialog';
  dialog.style.cssText = 'width:min(32rem,92vw);max-height:85vh;overflow:auto;background:Canvas;color:CanvasText';

  const has = (text, part) => text.toLocaleLowerCase('pt-BR').includes(part.toLocaleLowerCase('pt-BR'));
  let full = product.name.trim();
  if (product.brand && !has(full, product.brand)) full = `${product.brand} ${full}`;
  if (product.model && !has(full, product.model)) full = `${full} ${product.model}`;

  const field = (text, control) => {
    const label = element('label', text);
    label.append(control);
    return label;
  };
  const name = element('input', '');
  name.readOnly = true;
  name.value = full;
  const status = element('p', '', 'muted');
  status.setAttribute('role', 'status');
  const copy = button('Copiar nome', async () => {
    try { await navigator.clipboard.writeText(full); status.textContent = 'Nome copiado.'; }
    catch { name.select(); status.textContent = 'Texto selecionado: copie com Ctrl+C ou pelo menu.'; }
  });

  const by = document.createElement('select');
  by.append(new Option('Nome completo', full), new Option('Só o nome', product.name));
  if (product.model) by.append(new Option('Código do modelo', `${product.brand} ${product.model}`.trim()));

  const cep = element('input', '');
  cep.inputMode = 'numeric';
  cep.maxLength = 9;
  cep.value = storage.get('cep', '');
  cep.addEventListener('input', () => storage.set('cep', cep.value));

  const links = element('div', 'Carregando lojas…', 'actions');
  dialog.append(element('h2', 'Pesquisar nas lojas'), field('Produto', name), copy, status,
    field('Pesquisar por', by), links,
    element('p', 'Confira na loja se o modelo é exatamente este, além do preço e da disponibilidade. Poucos resultados? Troque o tipo de pesquisa.', 'muted'),
    field('Seu CEP (salvo neste navegador, para copiar na loja)', cep),
    element('p', 'O frete deve ser calculado no site da loja.', 'muted'),
    button('Fechar', () => dialog.close()));
  dialog.addEventListener('close', () => dialog.remove());
  document.body.append(dialog);
  dialog.showModal();

  const stores = await publishedData('lojas.json');
  const paint = () => {
    const query = encodeURIComponent(by.value.replace(/[\/()]/g, ' ').replace(/\s+/g, ' ').trim());
    links.replaceChildren(...stores.map((store) => {
      const link = element('a', store.nome, 'button secondary');
      if (/^https:\/\//.test(store.busca)) link.href = store.busca.replace('{q}', query);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      return link;
    }));
  };
  by.addEventListener('change', paint);
  paint();
}
