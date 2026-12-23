const LABELS = { compativel: 'Compatível', incompativel: 'Incompatibilidade identificada', nao_verificada: 'Compatibilidade não verificada' };

const initPcBuilder = () => initBuilder('pc', 'components');

// Base comum dos dois configuradores. "extra" monta o que é próprio do simulador.
async function initBuilder(grp, field, extra) {
  const message = byId('message');
  let draft;
  try { draft = openTracked(storage.get('currentProject', '')); }
  catch { message.textContent = STORAGE_ERROR; return; }
  const project = draft?.project;
  if (!project || project.type === (grp === 'pc' ? 'sim' : 'pc')) {
    message.textContent = `Abra um projeto com ${grp === 'pc' ? 'PC' : 'simulador'} em "Meus projetos" para configurar.`;
    return;
  }
  const slots = byId('slots'), filter = byId('filter'), total = byId('total'), checks = byId('checks');
  const title = byId('project');
  title.textContent = project.name;
  let categories, products, request = 0;
  try {
    [categories, products] = await Promise.all([api('/categories'), api('/products')]);
  } catch (error) { message.textContent = error.message; return; }
  if (!slots.isConnected) return; // a pessoa já saiu desta tela
  draft.sync();

  const chosen = (category) => project[field].find((i) => i.category === category);

  function save(changes) {
    saveDraft(draft, changes, message);
  }

  function showTotal() {
    const rest = project.budgetCents - project.totalCents;
    const unpriced = [...project.components, ...project.equipment].filter((i) => !i.priceCents).length;
    total.textContent = `Total do projeto: ${money(project.totalCents)}. ` +
      (!project.budgetCents ? 'Sem orçamento definido.'
        : rest >= 0 ? `Restam ${money(rest)}.` : `Atenção: ${money(-rest)} acima do orçamento. Você pode manter assim ou redistribuir na tela do projeto.`) +
      (unpriced ? ` ${unpriced} peça(s) sem preço: o total está incompleto.` : '');
  }

  async function verify() {
    const current = ++request, sent = itemsSignature(project);
    try {
      const results = await api('/builder/compatibility', { method: 'POST',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: [...project.components, ...project.equipment] }) });
      if (current !== request || !checks.isConnected || sent !== itemsSignature(project)) return;
      checks.replaceChildren(...results.map((r) =>
        element('li', `${LABELS[r.status]}. ${r.rule}: ${r.message}`, r.status)));
      if (!results.length) checks.append(element('li', 'Escolha peças relacionadas (ex.: processador e placa-mãe).'));
      saveAlerts(project.id, sent, results.filter((r) => r.status !== 'compativel').map((r) => `${r.rule}: ${r.message}`));
    } catch (error) { checks.replaceChildren(element('li', error.message)); }
  }

  function render() {
    const term = filter.value.toLocaleLowerCase('pt-BR');
    slots.replaceChildren(...categories.filter((c) => c.grp === grp).map((c) => {
      const item = chosen(c.id);
      const select = document.createElement('select');
      select.append(new Option('Nenhum', ''));
      const match = item && products.find((p) => p.id === item.productId && p.name === item.name);
      if (item && !match) select.append(new Option(`${item.name} (fora do catálogo)`, 'keep', true, true));
      for (const p of products) {
        if (p.category !== c.id) continue;
        if (p !== match && !`${p.name} ${p.brand}`.toLocaleLowerCase('pt-BR').includes(term)) continue;
        const offer = p.offers[0];
        select.append(new Option(`${p.name} - ${offer ? money(offer.priceCents) : 'sem preço'}${p.specs.level ? ` (${p.specs.level})` : ''}`, p.id, p === match, p === match));
      }
      select.addEventListener('change', () => {
        if (select.value === 'keep') return;
        const p = products.find((x) => x.id === Number(select.value));
        const others = project[field].filter((i) => i.category !== c.id);
        save({ [field]: p ? [...others, { productId: p.id, name: p.name, category: c.id,
          priceCents: p.offers[0]?.priceCents || 0 }] : others });
        render();
        refresh?.();
        verify();
      });
      const label = element('label', c.name);
      label.append(select);
      const row = element('div', '', 'slot');
      row.append(label);
      if (item) {
        const price = document.createElement('input');
        Object.assign(price, { type: 'number', min: 0, step: 0.01, value: item.priceCents / 100 });
        price.addEventListener('input', () => {
          const priceCents = Math.max(0, Math.round(Number(price.value) * 100) || 0);
          save({ [field]: project[field].map((i) => i.category === c.id ? { ...i, priceCents } : i) });
          showTotal();
        });
        const priceLabel = element('label', 'Preço (R$)');
        priceLabel.append(price);
        row.append(priceLabel);
      }
      return row;
    }));
    showTotal();
  }

  const refresh = extra?.(() => project, save);
  refresh?.();
  filter.addEventListener('input', render);
  watch(slots, (type) => {
    if (slots.contains(document.activeElement) && isTyping(document.activeElement)) return;
    try {
      const result = draft.sync();
      report(project.id, result);
      if (result.deleted || (!result.changed && type !== 'projects-changed')) return;
      title.textContent = project.name;
      render();
      refresh?.();
      verify();
    } catch { message.textContent = STORAGE_ERROR; }
  });
  showNotices();
  render();
  verify();
}
