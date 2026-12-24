const LABELS = { compativel: 'Compatível', incompativel: 'Incompatibilidade identificada', nao_verificada: 'Compatibilidade não verificada' };

const initPcBuilder = () => initBuilder('pc', 'components');

// Ordem natural de montagem; o que não está aqui vai para o fim.
const ORDER = ['cpu', 'motherboard', 'ram', 'gpu', 'ssd', 'storage', 'psu', 'case', 'cooler', 'fan', 'monitor', 'keyboard', 'mouse', 'headset',
  'base-dd', 'base-belt-gear', 'wheel', 'pedals-loadcell', 'pedals', 'cockpit', 'seat', 'mount', 'shifter', 'handbrake', 'ultrawide', 'triple', 'vr', 'motion'];
const rank = (id) => (ORDER.indexOf(id) + 1) || ORDER.length + 1;

function pcRequirements(components) {
  const chosen = new Set(components.map((i) => i.category));
  const out = [];
  const need = (label, categories, kind = 'Falta') => { if (!categories.some((c) => chosen.has(c))) out.push(`${kind}: ${label}.`); };
  need('processador', ['cpu']);
  need('placa-mãe', ['motherboard']);
  need('memória RAM', ['ram']);
  need('armazenamento', ['ssd', 'storage']);
  need('fonte', ['psu']);
  need('gabinete', ['case']);
  need('placa de vídeo (dispensável só se o processador tiver vídeo integrado)', ['gpu'], 'Recomendado');
  need('cooler (dispensável se vier com o processador)', ['cooler'], 'Recomendado');
  return out;
}

// Base comum dos dois configuradores. "extra" monta o que é próprio do simulador.
async function initBuilder(grp, field, extra) {
  const message = byId('message');
  let draft;
  try { draft = openTracked(storage.get('currentProject', '')); }
  catch { message.textContent = STORAGE_ERROR; return; }
  const project = draft?.project;
  if (!project || project.type === (grp === 'pc' ? 'sim' : 'pc')) {
    message.textContent = `Abra um projeto com ${grp === 'pc' ? 'PC' : 'simulador'} em "Meus projetos" para configurar.`;
    byId('filter').parentElement.hidden = true;
    byId('config-bar').hidden = true;
    byId('slots').before(emptyState('Nenhum projeto compatível está aberto.', '#projetos', 'Escolher um projeto'));
    return;
  }
  const slots = byId('slots'), filter = byId('filter'), total = byId('total'), checks = byId('checks');
  const title = byId('project');
  title.textContent = project.name;
  byId('other').hidden = project.type !== 'ambos';
  const onlyFit = byId('only-fit');
  let categories, products, conflicts = {}, request = 0, asked = 0;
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
    const unpriced = activeItems(project).filter((i) => !i.priceCents).length;
    total.style.setProperty('--used', project.budgetCents ? Math.min(100, project.totalCents / project.budgetCents * 100) + '%' : '0%');
    total.className = project.budgetCents && rest < 0 ? 'over' : '';
    if (grp === 'pc') byId('requirements').replaceChildren(...pcRequirements(project.components).map((t) => element('li', t)));
    total.textContent = `Total do projeto: ${money(project.totalCents)}. ` +
      (!project.budgetCents ? 'Sem orçamento definido.'
        : rest >= 0 ? `Restam ${money(rest)}.` : `Atenção: ${money(-rest)} acima do orçamento. Você pode manter assim ou redistribuir na tela do projeto.`) +
      (unpriced ? ` ${unpriced} peça(s) sem preço: o total está incompleto.` : '');
  }

  async function verify() {
    const current = ++request, sent = itemsSignature(project);
    try {
      const results = await api('/builder/compatibility', { method: 'POST',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: activeItems(project) }) });
      if (current !== request || !checks.isConnected || sent !== itemsSignature(project)) return;
      checks.replaceChildren(...results.map((r) =>
        element('li', `${LABELS[r.status]}. ${r.rule}: ${r.message}`, r.status)));
      if (!results.length) checks.append(element('li', 'Escolha peças relacionadas (ex.: processador e placa-mãe).'));
      saveAlerts(project.id, sent, results.filter((r) => r.status !== 'compativel').map((r) => `${r.rule}: ${r.message}`));
    } catch (error) { checks.replaceChildren(element('li', error.message)); }
  }

  // Descobre quais opções entrariam em conflito com o que já está escolhido.
  async function mark() {
    const current = ++asked;
    try {
      const found = await postJson('/builder/options', { items: activeItems(project) });
      if (current !== asked || !slots.isConnected) return;
      conflicts = found;
      for (const option of slots.querySelectorAll('option[value]')) {
        const reason = found[option.value];
        option.text = option.dataset.label ? option.dataset.label + (reason ? ' | incompatível' : '') : option.text;
        option.title = reason || '';
        option.hidden = option.disabled = !!reason && onlyFit.checked && !option.selected;
      }
    } catch { /* sem marcação; a verificação abaixo continua valendo */ }
  }

  function render() {
    const term = filter.value.toLocaleLowerCase('pt-BR');
    slots.replaceChildren(...categories.filter((c) => c.grp === grp).sort((x, y) => rank(x.id) - rank(y.id)).map((c) => {
      const item = chosen(c.id);
      const select = document.createElement('select');
      select.append(new Option('Nenhum', ''));
      const match = item && products.find((p) => p.id === item.productId && p.name === item.name);
      if (item && !match) select.append(new Option(`${item.name} (fora do catálogo)`, 'keep', true, true));
      for (const p of products) {
        if (p.category !== c.id) continue;
        if (p !== match && !`${p.name} ${p.brand}`.toLocaleLowerCase('pt-BR').includes(term)) continue;
        const offer = p.offers[0];
        const option = new Option(`${p.name} - ${offer ? money(offer.priceCents) : 'sem preço'}${p.specs.level ? ` (${p.specs.level})` : ''}`, p.id, p === match, p === match);
        option.dataset.label = option.text;
        if (conflicts[p.id]) {
          if (onlyFit.checked && p !== match) continue;
          option.text += ' | incompatível';
          option.title = conflicts[p.id];
        }
        select.append(option);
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
        mark();
        slots.querySelector(`[data-category="${c.id}"] select`)?.focus();
      });
      const label = element('label', c.name);
      label.append(select);
      const row = element('div', '', 'slot');
      row.dataset.category = c.id; // só visual: escolhe o ícone
      row.append(label);
      if (match) row.append(button('Pesquisar nas lojas', () => searchStores(match)));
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
        const offer = match?.offers[0];
        if (offer && offer.priceCents !== item.priceCents) {
          row.append(button(`Catálogo: ${money(offer.priceCents)}. Usar este preço`, () => {
            save({ [field]: project[field].map((i) => i.category === c.id ? { ...i, priceCents: offer.priceCents } : i) });
            render();
          }, 'link'));
        }
      }
      return row;
    }));
    showTotal();
  }

  const refresh = extra?.(() => project, save);
  refresh?.();
  filter.addEventListener('input', () => { render(); mark(); });
  onlyFit.addEventListener('change', () => { render(); mark(); });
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
      mark();
    } catch { message.textContent = STORAGE_ERROR; }
  });
  showNotices();
  render();
  verify();
  mark();
}
