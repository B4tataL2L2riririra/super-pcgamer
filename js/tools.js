const allItems = (p) => [...p.components, ...p.equipment];
const applyUpgrades = (items, upgrades) => upgrades.reduce(
  (list, u) => [...list.filter((i) => i.category !== u.category), u], items);

// Célula iniciada por =, +, - ou @ viraria fórmula na planilha.
const csvCell = (v) => `"${String(v).replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`;
function saveFile(name, text, type) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], { type }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

// Linhas [rótulo, valores, são diferentes?]. Não declara vencedor.
function compareRows(columns) {
  const keys = [...new Set(columns.flatMap((c) => Object.keys(c)))];
  return keys.map((k) => {
    const values = columns.map((c) => String(c[k] ?? 'sem dado'));
    return [k, values, new Set(values).size > 1];
  });
}

function currentDraft() {
  try { return openTracked(storage.get('currentProject', '')); }
  catch { byId('message').textContent = STORAGE_ERROR; }
}

function input(label, value, onChange, type = 'text') {
  const field = document.createElement('input');
  field.type = type;
  if (type === 'checkbox') field.checked = value; else field.value = value;
  field.addEventListener('change', () => onChange(type === 'checkbox' ? field.checked : field.value));
  const wrap = element('label', label);
  wrap.append(field);
  return wrap;
}
const toCents = (v) => Math.max(0, Math.round(Number(v) * 100) || 0);

async function initCompare() {
  const selects = [...document.querySelectorAll('.pick')];
  const mode = byId('mode'), table = byId('table');
  const only = byId('only-diff'), filter = byId('kind');
  let products = [], projects = [];
  try { products = await api('/products'); projects = loadProjects(); }
  catch (error) { byId('message').textContent = error.message; }
  const names = await categoryNames();
  if (!table.isConnected) return;
  filter.append(new Option('Todas', ''), ...[...new Set(products.map((p) => p.category))].map((c) => new Option(names[c] || c, c)));

  let cheapest;
  function column(id) {
    if (mode.value === 'projects') {
      const p = projects.find((x) => x.id === id);
      return { Nome: p.name, Total: money(p.totalCents), Orçamento: money(p.budgetCents),
        Saldo: p.budgetCents ? money(p.budgetCents - p.totalCents) : undefined, Itens: activeItems(p).length,
        ...Object.fromEntries(activeItems(p).map((i) => [names[i.category] || i.category, `${i.name} (${money(i.priceCents)})`])),
        Alertas: p.alerts.join(' | ') || 'nenhum' };
    }
    const p = products.find((x) => x.id === Number(id)), offer = p.offers[0], price = offer?.priceCents;
    const score = Number(p.specs.score);
    return { Nome: p.name, Categoria: names[p.category] || p.category,
      Preço: price === undefined ? undefined : money(price) + (price === cheapest ? ' (menor)' : ''),
      Loja: offer?.store, Frete: offer?.freightCents == null ? undefined : money(offer.freightCents),
      'Preço por ponto': score > 0 && price !== undefined ? money(price / score) : undefined,
      ...Object.fromEntries(Object.entries(p.specs).map(([k, v]) => [specLabel(k), v])) };
  }
  function draw() {
    const ids = selects.map((s) => s.value).filter(Boolean);
    table.replaceChildren();
    if (ids.length < 2) return table.append(element('caption', 'Escolha pelo menos dois itens.'));
    const prices = mode.value === 'projects' ? [] : ids.map((id) => products.find((x) => x.id === Number(id)).offers[0]?.priceCents).filter((x) => x !== undefined);
    cheapest = prices.length > 1 && new Set(prices).size > 1 ? Math.min(...prices) : undefined;
    for (const [label, values, differs] of compareRows(ids.map(column))) {
      if (only.checked && !differs && label !== 'Nome') continue;
      const row = element('tr', '', differs ? 'differs' : '');
      row.append(element('th', label), ...values.map((v) => element('td', v)));
      table.append(row);
    }
  }
  function fill() {
    const source = mode.value === 'projects' ? projects : products.filter((p) => !filter.value || p.category === filter.value);
    filter.parentElement.hidden = mode.value === 'projects';
    for (const s of selects) {
      const chosen = s.value;
      s.replaceChildren(new Option('Nenhum', ''), ...source.map((x) => new Option(x.name, x.id)));
      s.value = chosen;
      if (s.selectedIndex < 0) s.value = '';
    }
    draw();
  }
  watch(table, () => {
    const chosen = selects.map((s) => s.value);
    try { projects = loadProjects(); } catch { return; }
    fill();
    selects.forEach((s, i) => { s.value = chosen[i]; if (s.selectedIndex < 0) s.value = ''; });
    draw();
  });
  mode.addEventListener('change', fill);
  filter.addEventListener('change', fill);
  only.addEventListener('change', draw);
  for (const s of selects) s.addEventListener('change', draw);
  fill();
}

async function initShopping() {
  const draft = currentDraft(), project = draft?.project;
  const list = byId('list'), message = byId('message'), withFreight = byId('with-freight'), total = byId('total');
  if (!project) {
    for (const el of [withFreight.parentElement, byId('export-bar')]) el.hidden = true;
    list.before(emptyState('Abra um projeto para ver a lista de compras.', '#projetos', 'Escolher um projeto'));
    return;
  }
  let products = [];
  try { products = await api('/products'); } catch (error) { message.textContent = error.message; }
  const names = await categoryNames();
  if (!list.isConnected) return;
  draft.sync();
  withFreight.checked = storage.get('withFreight', '') === '1';

  // Loja, frete e link só vêm do catálogo se o preço for o mesmo da oferta.
  function row(item) {
    const found = products.find((p) => p.id === item.productId && p.name === item.name);
    const offer = item.own ? undefined : found?.offers.find((o) => o.priceCents === item.priceCents);
    return { ...item, store: item.store || offer?.store || '', url: item.url || offer?.url || '',
      freightCents: item.freightCents ?? offer?.freightCents ?? null };
  }
  // Ao editar loja, frete ou link, o que está na tela passa a valer (inclusive vazio).
  function update(category, changes) {
    const current = activeItems(project).find((i) => i.category === category);
    if (changes && ['store', 'url', 'freightCents'].some((k) => k in changes)) {
      const shown = row(current);
      changes = { store: shown.store, url: shown.url, freightCents: shown.freightCents, ...changes, own: true };
      if (changes.url && !/^https?:\/\//i.test(changes.url)) {
        render();
        message.textContent = 'O link precisa começar com http:// ou https://. Nada foi alterado.';
        return;
      }
    }
    const map = (items) => items.map((i) => i.category === category ? { ...i, ...changes } : i)
      .filter((i) => !(i.category === category && changes === null));
    const drop = (items) => items.filter((i) => i.category !== category);
    const list = changes ? map : drop;
    const result = saveDraft(draft, {
      components: project.type === 'sim' ? project.components : list(project.components),
      equipment: project.type === 'pc' ? project.equipment : list(project.equipment) }, message);
    if (!result.failed) render();
  }
  function render() {
    const rows = activeItems(project).map(row);
    list.replaceChildren(...rows.map((r) => {
      const set = (changes) => update(r.category, changes);
      const price = withFreight.checked
        ? (r.freightCents === null ? `${money(r.priceCents)} + frete não informado` : `${money(r.priceCents + r.freightCents)} com frete`)
        : `${money(r.priceCents)}, frete ${r.freightCents === null ? 'não informado' : money(r.freightCents)}`;
      const item = element('li', '');
      const fields = element('div', '', 'toolbar');
      fields.append(
        input('Comprado', r.bought, (v) => set({ bought: v }), 'checkbox'),
        input('Loja', r.store, (v) => set({ store: v })),
        input('Preço (R$)', r.priceCents / 100, (v) => set({ priceCents: toCents(v) }), 'number'),
        input('Frete (R$)', r.freightCents === null ? '' : r.freightCents / 100, (v) => set({ freightCents: v === '' ? null : toCents(v) }), 'number'),
        input('Link', r.url, (v) => set({ url: v }), 'url'),
        button('Remover', () => { if (confirm(`Remover "${r.name}" do projeto?`)) set(null); }));
      if (r.url) {
        const link = element('a', 'Abrir loja');
        Object.assign(link, { href: r.url, target: '_blank', rel: 'noopener' });
        fields.append(link, button('Copiar link', () => navigator.clipboard
          ? navigator.clipboard.writeText(r.url).then(() => { message.textContent = 'Link copiado.'; })
          : prompt('Copie o link:', r.url)));
      }
      item.className = r.bought ? 'done' : '';
      item.append(element('strong', `${r.name} (${names[r.category] || r.category}): ${price}`), fields);
      return item;
    }));
    if (!rows.length) list.append(element('li', 'O projeto ainda não tem peças.'));
    const sum = (items) => items.reduce((s, r) => s + r.priceCents + (r.freightCents || 0), 0);
    const unknown = rows.filter((r) => r.freightCents === null).length;
    total.textContent = `Total com fretes informados: ${money(sum(rows))}. Falta comprar: ${money(sum(rows.filter((r) => !r.bought)))}.` +
      (unknown ? ` ${unknown} item(ns) sem frete informado.` : '') +
      (rows.length ? ` Comprados: ${rows.filter((r) => r.bought).length} de ${rows.length}.` : '');
    const stores = {};
    for (const r of rows.filter((x) => !x.bought)) {
      const entry = stores[r.store || 'Loja não informada'] ??= { count: 0, cents: 0 };
      entry.count++;
      entry.cents += r.priceCents + (r.freightCents || 0);
    }
    const summary = Object.entries(stores).map(([name, s]) => element('li', `${name}: ${s.count} item(ns) a comprar, ${money(s.cents)}`));
    byId('by-store').replaceChildren(...summary);
  }
  withFreight.onchange = () => { storage.set('withFreight', withFreight.checked ? '1' : ''); render(); };
  const exported = () => activeItems(project).map(row);
  byId('export').onclick = () => saveFile('lista-de-compras.json',
    JSON.stringify({ project: project.name, items: exported() }, null, 1), 'application/json');
  byId('export-csv').onclick = () => {
    const reais = (c) => (c === null ? '' : (c / 100).toFixed(2).replace('.', ','));
    const lines = [['Categoria', 'Item', 'Loja', 'Preço', 'Frete', 'Comprado', 'Link'], ...exported().map((r) =>
      [names[r.category] || r.category, r.name, r.store, reais(r.priceCents), reais(r.freightCents), r.bought ? 'sim' : 'não', r.url])];
    saveFile('lista-de-compras.csv', '\ufeff' + lines.map((l) => l.map(csvCell).join(';')).join('\r\n'), 'text/csv');
  };
  watch(list, (type) => {
    if (list.contains(document.activeElement) && isTyping(document.activeElement)) return;
    try {
      const result = draft.sync();
      report(project.id, result);
      if (!result.deleted && (result.changed || type === 'projects-changed')) render();
    } catch { message.textContent = STORAGE_ERROR; }
  });
  showNotices();
  render();
}

async function initUpgrades() {
  const draft = currentDraft(), project = draft?.project;
  const message = byId('message'), list = byId('list'), add = byId('add');
  const total = byId('total'), output = byId('performance');
  if (!project) {
    add.parentElement.hidden = true;
    list.before(emptyState('Abra um projeto para planejar upgrades.', '#projetos', 'Escolher um projeto'));
    return;
  }
  let products;
  try { products = await api('/products'); } catch (error) { message.textContent = error.message; return; }
  const names = await categoryNames();
  if (!list.isConnected) return;
  draft.sync();
  const usable = products.filter((p) => project.type === 'ambos' || (project.type === 'sim') === SIM_CATEGORIES.includes(p.category));
  add.append(new Option('Escolha uma peça', ''), ...usable.map((p) => new Option(
    p.offers[0] ? `${p.name} - ${money(p.offers[0].priceCents)}` : p.name, p.id)));

  // "Fiz este upgrade": a peça entra na montagem e sai do roteiro.
  function complete(n) {
    const u = project.upgrades[n];
    if (!confirm(`Marcar "${u.name}" como feito? Ele substitui a peça atual da mesma categoria no projeto.`)) return;
    const field = SIM_CATEGORIES.includes(u.category) ? 'equipment' : 'components';
    const { benefit, ...item } = u;
    const patch = { [field]: applyUpgrades(project[field], [{ ...item, benefit: '' }]), upgrades: project.upgrades.filter((_, i) => i !== n) };
    if (!saveDraft(draft, patch, message).failed) render();
  }
  let request = 0;

  function save(upgrades) {
    if (!saveDraft(draft, { upgrades }, message).failed) render();
  }
  async function render() {
    const current = ++request, steps = project.upgrades, rows = [];
    try {
      for (let n = 0; n < steps.length; n++) {
        const items = applyUpgrades(activeItems(project), steps.slice(0, n + 1));
        const problems = (await postJson('/builder/compatibility', { items })).filter((r) => r.status !== 'compativel');
        rows.push(problems.map((r) => `${r.status === 'incompativel' ? 'Depende de outra troca' : 'Não verificado'}: ${r.message}`));
      }
      const before = await postJson('/builder/performance', { items: activeItems(project) });
      const after = await postJson('/builder/performance', { items: applyUpgrades(activeItems(project), steps) });
      if (current !== request || !list.isConnected) return;
      list.replaceChildren(...steps.map((u, n) => {
        const item = element('li', '');
        const info = element('div', '');
        const old = applyUpgrades(activeItems(project), steps.slice(0, n)).find((i) => i.category === u.category);
        const spent = steps.slice(0, n + 1).reduce((s, x) => s + x.priceCents, 0);
        info.append(element('strong', `${n + 1}. ${u.name}: ${money(u.priceCents)}`),
          element('div', `${names[u.category] || u.category}. ${old ? `Substitui ${old.name}.` : 'Peça nova.'} Gasto acumulado: ${money(spent)}.`, 'muted'),
          ...rows[n].map((t) => element('div', t, 'muted')));
        const fields = element('div', '', 'toolbar');
        fields.append(
          input('Preço (R$)', u.priceCents / 100, (v) => save(steps.map((s, i) => i === n ? { ...s, priceCents: toCents(v) } : s)), 'number'),
          input('Benefício esperado', u.benefit, (v) => save(steps.map((s, i) => i === n ? { ...s, benefit: v } : s))),
          button('Subir', () => { if (n) save(steps.map((s, i) => i === n - 1 ? u : i === n ? steps[n - 1] : s)); }),
          button('Descer', () => { if (n < steps.length - 1) save(steps.map((s, i) => i === n ? steps[n + 1] : i === n + 1 ? u : s)); }),
          button('Marcar como feito', () => complete(n)),
          button('Remover', () => save(steps.filter((_, i) => i !== n))));
        item.append(info, fields);
        return item;
      }));
      const upgraded = applyUpgrades(activeItems(project), steps);
      total.textContent = `Hoje: ${money(project.totalCents)}. Custo dos upgrades: ${money(steps.reduce((s, u) => s + u.priceCents, 0))}. Configuração final: ${money(upgraded.reduce((s, i) => s + i.priceCents, 0))}.`;
      const over = upgraded.reduce((s, i) => s + i.priceCents, 0) - project.budgetCents;
      if (project.budgetCents && over > 0) total.textContent += ` A configuração final passa ${money(over)} do orçamento do projeto.`;
      if (!steps.length) list.append(element('li', 'Nenhum upgrade planejado. Escolha uma peça acima para montar o roteiro.'));
      output.replaceChildren(...(project.type === 'sim' || !steps.length ? [] :
        [...before.map((t) => element('li', `Antes: ${t}`)), ...after.map((t) => element('li', `Depois: ${t}`))]));
    } catch (error) { message.textContent = error.message; }
  }
  add.addEventListener('change', () => {
    const p = products.find((x) => x.id === Number(add.value));
    add.value = '';
    if (p) save([...project.upgrades, { productId: p.id, name: p.name, category: p.category, priceCents: p.offers[0]?.priceCents || 0 }]);
  });
  watch(list, (type) => {
    if (list.contains(document.activeElement) && isTyping(document.activeElement)) return;
    try {
      const result = draft.sync();
      report(project.id, result);
      if (!result.deleted && (result.changed || type === 'projects-changed')) render();
    } catch { message.textContent = STORAGE_ERROR; }
  });
  showNotices();
  render();
}

if (typeof module !== 'undefined') module.exports = { applyUpgrades, compareRows };
