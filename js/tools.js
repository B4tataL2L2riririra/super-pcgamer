const allItems = (p) => [...p.components, ...p.equipment];
const applyUpgrades = (items, upgrades) => upgrades.reduce(
  (list, u) => [...list.filter((i) => i.category !== u.category), u], items);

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
  let products = [], projects = [];
  try { products = await api('/products'); projects = loadProjects(); }
  catch (error) { byId('message').textContent = error.message; }

  function column(id) {
    if (mode.value === 'projects') {
      const p = projects.find((x) => x.id === id);
      return { Nome: p.name, Total: money(p.totalCents), Orçamento: money(p.budgetCents),
        ...Object.fromEntries(allItems(p).map((i) => [i.category, i.name])), Alertas: p.alerts.join(' | ') || 'nenhum' };
    }
    const p = products.find((x) => x.id === Number(id)), price = p.offers[0]?.priceCents;
    const score = Number(p.specs.score);
    return { Nome: p.name, Categoria: p.category, Preço: price === undefined ? undefined : money(price),
      'Preço por ponto': score > 0 && price !== undefined ? money(price / score) : undefined, ...p.specs };
  }
  function draw() {
    const ids = selects.map((s) => s.value).filter(Boolean);
    table.replaceChildren();
    if (ids.length < 2) return table.append(element('caption', 'Escolha pelo menos dois itens.'));
    for (const [label, values, differs] of compareRows(ids.map(column))) {
      const row = element('tr', '', differs ? 'differs' : '');
      row.append(element('th', label), ...values.map((v) => element('td', v)));
      table.append(row);
    }
  }
  function fill() {
    const source = mode.value === 'projects' ? projects : products;
    for (const s of selects) s.replaceChildren(new Option('Nenhum', ''), ...source.map((x) => new Option(x.name, x.id)));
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
  for (const s of selects) s.addEventListener('change', draw);
  fill();
}

async function initShopping() {
  const draft = currentDraft(), project = draft?.project;
  const list = byId('list'), message = byId('message'), withFreight = byId('with-freight'), total = byId('total');
  if (!project) { message.textContent ||= 'Abra um projeto em "Meus projetos".'; return; }
  let products = [];
  try { products = await api('/products'); } catch (error) { message.textContent = error.message; }
  if (!list.isConnected) return;
  draft.sync();
  withFreight.checked = storage.get('withFreight', '') === '1';

  // Loja, frete e link só vêm do catálogo se o preço for o mesmo da oferta.
  function row(item) {
    const found = products.find((p) => p.id === item.productId && p.name === item.name);
    const offer = found?.offers.find((o) => o.priceCents === item.priceCents);
    return { ...item, store: item.store || offer?.store || '', url: item.url || offer?.url || '',
      freightCents: item.freightCents ?? offer?.freightCents ?? null };
  }
  function update(category, changes) {
    const map = (items) => items.map((i) => i.category === category ? { ...i, ...changes } : i)
      .filter((i) => !(i.category === category && changes === null));
    const drop = (items) => items.filter((i) => i.category !== category);
    const result = saveDraft(draft, {
      components: changes ? map(project.components) : drop(project.components),
      equipment: changes ? map(project.equipment) : drop(project.equipment) }, message);
    if (!result.failed) render();
  }
  function render() {
    const rows = allItems(project).map(row);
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
      item.append(element('strong', `${r.name} (${r.category}): ${price}`), fields);
      return item;
    }));
    if (!rows.length) list.append(element('li', 'O projeto ainda não tem peças.'));
    const sum = (items) => items.reduce((s, r) => s + r.priceCents + (r.freightCents || 0), 0);
    const unknown = rows.filter((r) => r.freightCents === null).length;
    total.textContent = `Total com fretes informados: ${money(sum(rows))}. Falta comprar: ${money(sum(rows.filter((r) => !r.bought)))}.` +
      (unknown ? ` ${unknown} item(ns) sem frete informado.` : '');
  }
  withFreight.onchange = () => { storage.set('withFreight', withFreight.checked ? '1' : ''); render(); };
  byId('export').onclick = () => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([JSON.stringify({ project: project.name, items: allItems(project).map(row) }, null, 1)]));
    link.download = 'lista-de-compras.json';
    link.click();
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
  if (!project) { message.textContent ||= 'Abra um projeto em "Meus projetos".'; return; }
  let products;
  try { products = await api('/products'); } catch (error) { message.textContent = error.message; return; }
  if (!list.isConnected) return;
  draft.sync();
  const usable = products.filter((p) => project.type === 'ambos' ||
    (project.type === 'sim') === SIM_CATEGORIES.concat('shifter', 'handbrake', 'seat', 'mount', 'motion', 'sim-accessory').includes(p.category));
  add.append(new Option('Escolha uma peça', ''), ...usable.map((p) => new Option(p.name, p.id)));
  let request = 0;

  function save(upgrades) {
    if (!saveDraft(draft, { upgrades }, message).failed) render();
  }
  async function render() {
    const current = ++request, steps = project.upgrades, rows = [];
    try {
      for (let n = 0; n < steps.length; n++) {
        const items = applyUpgrades(allItems(project), steps.slice(0, n + 1));
        const problems = (await postJson('/builder/compatibility', { items })).filter((r) => r.status !== 'compativel');
        rows.push(problems.map((r) => `${r.status === 'incompativel' ? 'Depende de outra troca' : 'Não verificado'}: ${r.message}`));
      }
      const before = await postJson('/builder/performance', { items: allItems(project) });
      const after = await postJson('/builder/performance', { items: applyUpgrades(allItems(project), steps) });
      if (current !== request || !list.isConnected) return;
      list.replaceChildren(...steps.map((u, n) => {
        const item = element('li', '');
        const info = element('div', '');
        info.append(element('strong', `${n + 1}. ${u.name}: ${money(u.priceCents)}`), ...rows[n].map((t) => element('div', t, 'muted')));
        const fields = element('div', '', 'toolbar');
        fields.append(
          input('Preço (R$)', u.priceCents / 100, (v) => save(steps.map((s, i) => i === n ? { ...s, priceCents: toCents(v) } : s)), 'number'),
          input('Benefício esperado', u.benefit, (v) => save(steps.map((s, i) => i === n ? { ...s, benefit: v } : s))),
          button('Subir', () => { if (n) save(steps.map((s, i) => i === n - 1 ? u : i === n ? steps[n - 1] : s)); }),
          button('Remover', () => save(steps.filter((_, i) => i !== n))));
        item.append(info, fields);
        return item;
      }));
      const upgraded = applyUpgrades(allItems(project), steps);
      total.textContent = `Hoje: ${money(project.totalCents)}. Custo dos upgrades: ${money(steps.reduce((s, u) => s + u.priceCents, 0))}. Configuração final: ${money(upgraded.reduce((s, i) => s + i.priceCents, 0))}.`;
      output.replaceChildren(...(project.type === 'sim' ? [] :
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
