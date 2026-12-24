const postJson = (path, body) => api(path, { method: 'POST',
  headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

// Uma proposta só vale para o estado do projeto em que foi pedida.
function projectState(id) {
  const p = loadProjects().find((x) => x.id === id);
  return p && JSON.stringify([p.type, p.sim.cockpit, p.sim.modality, p.sim.level, p.strategy, p.budgetCents, p.components, p.equipment]);
}
const OUTDATED = 'O projeto mudou desde o pedido. Nada foi aplicado: peça a recomendação de novo.';

// Recomendação e desempenho na tela do projeto. Nada muda sem "Aplicar".
function initAdvisor(draft, apply) {
  const box = byId('advice'), output = byId('performance'), recommendButton = byId('recommend');
  const project = draft.project;
  const show = (...lines) => box.replaceChildren(...lines.map((l) => element('p', l)));
  let analysis = 0, proposal = 0, listed = '';
  const keepBox = byId('keep');
  const free = new Set(); // peças desmarcadas: podem ser substituídas
  const keyOf = (i) => `${i.category}|${i.productId}|${i.name}`;

  function paintKeep() {
    const items = activeItems(project);
    const signature = JSON.stringify(items.map(keyOf));
    if (signature === listed) return;
    listed = signature;
    analyze(); // desempenho e alertas acompanham as peças ativas (inclusive ao trocar o tipo)
    checkAlerts();
    const toggle = button('Rebalancear tudo (desmarcar todas)', () => {
      const boxes = [...keepBox.querySelectorAll('input')], keepAll = boxes.every((b) => !b.checked);
      for (const box of boxes) if (box.checked !== keepAll) box.click();
      toggle.textContent = keepAll ? 'Rebalancear tudo (desmarcar todas)' : 'Manter todas';
    });
    keepBox.replaceChildren(...(items.length ? [element('p', 'Manter na recomendação (desmarque o que pode ser substituído):'), toggle] : []),
      ...items.map((i) => {
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.checked = !free.has(keyOf(i));
        input.addEventListener('change', () => {
          if (input.checked) free.delete(keyOf(i)); else free.add(keyOf(i));
          proposal++; // a proposta anterior deixa de valer
          show();
        });
        const label = element('label', '', 'keep');
        label.append(input, i.name);
        return label;
      }));
  }
  paintKeep();

  async function analyze() {
    const current = ++analysis;
    if (project.type === 'sim') return output.replaceChildren();
    try {
      const lines = await postJson('/builder/performance', { items: project.components });
      if (current === analysis) output.replaceChildren(...lines.map((l) => element('li', l)));
    } catch (error) { if (current === analysis) output.replaceChildren(element('li', error.message)); }
  }

  recommendButton.addEventListener('click', async () => {
    const current = ++proposal;
    try {
      draft.sync();
      const state = projectState(project.id);
      const outdated = () => current !== proposal || !box.isConnected || projectState(project.id) !== state;
      const all = structuredClone(activeItems(project));
      const names = await categoryNames();
      const named = (text) => text.replace(/[a-z]+(?:-[a-z]+)*(?=(?:,| ou |\.$|$))/g, (id) => names[id] ?? id);
      const r = await postJson('/builder/recommend', {
        type: project.type, cockpit: project.sim.cockpit, modality: project.sim.modality, level: project.sim.level, strategy: project.strategy, budgetCents: project.budgetCents,
        items: all.map(({ productId, name, category, priceCents }) =>
          ({ productId, name, category, priceCents, keep: !free.has(keyOf({ productId, name, category })) })) });
      if (outdated()) return show(OUTDATED);
      const gaps = r.missing.length ? `Sem produto com preço para: ${r.missing.map(named).join(', ')}. A montagem está incompleta.` : '';
      if (!r.ok) return show(r.message.replace(/(para: )(.*)$/, (_, start, rest) => start + named(rest)), gaps);
      if (!r.items.length) {
        return show(r.keptCount ? 'Nada a sugerir: as categorias com produtos já estão preenchidas. Desmarque o que pode ser substituído.'
          : 'Nenhum produto com preço nas categorias necessárias. Importe ofertas no catálogo.', gaps);
      }
      // Frete informado na mesma oferta usada no preço.
      const products = await api('/products');
      if (outdated()) return show(OUTDATED);
      const offers = r.items.map((i) => products.find((p) => p.id === i.productId)?.offers.find((o) => o.priceCents === i.priceCents));
      const freight = offers.reduce((s, o) => s + (o?.freightCents ?? 0), 0);
      const unknownFreight = offers.filter((o) => o?.freightCents == null).length;
      show(r.note,
        ...r.items.map((i) => {
          const old = all.find((o) => o.category === i.category);
          const percent = project.budgetCents ? `, ${Math.round(i.priceCents / project.budgetCents * 100)}% do orçamento` : '';
          return `${names[i.category] || i.category}: ${i.name}, ${money(i.priceCents)}${percent}${old && old.name !== i.name ? ` (no lugar de ${old.name})` : ''}`;
        }),
        freight ? `Frete informado das sugestões: ${money(freight)}${unknownFreight ? `, sem contar ${unknownFreight} item(ns) sem frete` : ''}.` : '',
        r.above?.length ? `Nada no nível escolhido para: ${r.above.map(named).join(', ')}. Foi usado um nível acima.` : '',
        `Total ${money(r.totalCents)} (sugestões PC ${money(r.pcCents)}, simulador ${money(r.simCents)}, mantidas ${money(r.reservedCents)}). Frete não incluído.`,
        !r.shortfallCents && r.totalCents < project.budgetCents ? `Sobram ${money(project.budgetCents - r.totalCents)}.` : '',
        r.byPrice.length ? `Comparados só pelo preço, sem nota de desempenho: ${r.byPrice.map(named).join(', ')}. Preencha "Nota de desempenho" no catálogo para a escolha ficar precisa.` : '',
        r.complete ? '' : 'Catálogo grande: esta é a melhor montagem encontrada dentro do limite de busca.',
        r.keptCount ? `${r.keptCount} peça(s) mantida(s) não foram reavaliadas. Para rebalancear tudo, desmarque-as acima.` : '',
        r.shortfallCents ? `Não há combinação compatível dentro do orçamento: a mais barata encontrada passa ${money(r.shortfallCents)}.` : '',
        r.unpriced ? `${r.unpriced} peça(s) mantida(s) sem preço: o total está incompleto.` : '',
        ...r.unverified.map((m) => `Não verificado. ${m}`),
        gaps);
      const applyButton = button(r.shortfallCents ? 'Aplicar acima do orçamento' : 'Aplicar ao projeto', () => {
        applyButton.disabled = true;
        if (outdated()) return show(OUTDATED);
        draft.sync();
        const merge = (i) => ({ ...all.find((o) => o.productId === i.productId && o.name === i.name), ...i });
        const items = r.items.map(merge);
        const keep = (list) => list.filter((i) => !r.replaces.includes(i.category));
        const isPc = (i) => !SIM_CATEGORIES.includes(i.category);
        const result = apply({ components: project.type === 'sim' ? project.components : [...keep(project.components), ...items.filter(isPc)],
          equipment: project.type === 'pc' ? project.equipment : [...keep(project.equipment), ...items.filter((i) => !isPc(i))] });
        if (result.deleted || result.failed || result.conflict) return show('A recomendação não foi aplicada por completo. Veja o aviso.');
        show('Recomendação aplicada.');
        checkAlerts();
        analyze();
      }, '');
      box.append(applyButton);
    } catch (error) { show(error.message); }
  });

  // Refeito ao abrir o projeto e após aplicar: alerta antigo não fica na tela.
  async function checkAlerts() {
    const sent = itemsSignature(project), list = byId('alerts');
    try {
      const results = await postJson('/builder/compatibility', { items: activeItems(project) });
      const problems = results.filter((x) => x.status !== 'compativel');
      saveAlerts(project.id, sent, problems.map((x) => `${x.rule}: ${x.message}`));
      if (!list.isConnected || sent !== itemsSignature(project)) return;
      list.replaceChildren(...problems.map((x) => element('li', `${x.rule}: ${x.message}`, x.status)));
    } catch { /* os alertas são recalculados ao abrir um configurador */ }
  }
  return paintKeep;
}
const SIM_CATEGORIES = ['base-dd', 'base-belt-gear', 'wheel', 'pedals', 'pedals-loadcell', 'cockpit', 'ultrawide', 'triple', 'vr',
  'shifter', 'handbrake', 'seat', 'mount', 'motion', 'sim-accessory'];
