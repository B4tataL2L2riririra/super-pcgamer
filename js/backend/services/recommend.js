PCSim.define('services/recommend', (module, exports, require) => {
// Recomendação: parte da montagem compatível mais barata e aplica a melhor troca por real gasto.
const { check } = require('./compatibility');

const PC = [['cpu', 9], ['gpu', 10], ['motherboard', 4], ['ram', 5], ['ssd', 4], ['psu', 3], ['case', 2], ['monitor', 5]];
const SIM = [['base-dd,base-belt-gear', 9], ['wheel', 6], ['pedals,pedals-loadcell', 8], ['cockpit', 6]];
// Importância relativa (não são percentuais do orçamento).
const BOOST = {
  desempenho: { gpu: 2, cpu: 1.7 },
  simulacao: { sim: 2, monitor: 1.5 }
};
const NOTES = {
  auto: 'Automático: cada troca é escolhida pelo maior ganho ponderado por real gasto.',
  desempenho: 'Desempenho: processador e placa de vídeo pesam mais.',
  equilibrio: 'Equilíbrio: favorece o lado (PC ou simulador) que recebeu menos dinheiro.',
  simulacao: 'Simulação: equipamentos do simulador e monitor pesam mais.'
};

function slotsFor(type, cockpit) {
  const slots = [];
  const add = (grp, list) => list.forEach(([cats, weight]) => slots.push({ grp, cats: cats.split(','), weight }));
  if (type !== 'sim') add('pc', PC);
  if (type !== 'pc') add('sim', SIM.filter(([c]) => c !== 'cockpit' || cockpit !== 'personalizado'));
  if (type === 'sim') add('sim', [['ultrawide,triple,vr', 5]]);
  return slots;
}

// Mesmas regras do configurador. Itens repetidos na categoria também são conferidos.
function violations(kept, picks) {
  const list = [...kept, ...picks.filter(Boolean)];
  const parts = Object.fromEntries(list.map((c) => [c.category, c.specs]));
  const results = check(parts);
  for (const c of list) {
    if (parts[c.category] !== c.specs) results.push(...check({ ...parts, [c.category]: c.specs }));
  }
  return results;
}
const incompatible = (results) => results.filter((r) => r.status === 'incompativel');
const compatible = (kept, picks) => !incompatible(violations(kept, picks)).length;
const messages = (results) => [...new Set(results.map((r) => `${r.rule}: ${r.message}`))];
const isSim = (category) => SIM.some(([cats]) => cats.split(',').includes(category)) ||
  ['ultrawide', 'triple', 'vr', 'shifter', 'handbrake', 'seat', 'mount', 'motion', 'sim-accessory'].includes(category);
const priced = (products, cats) => products
  .filter((p) => cats.includes(p.category) && p.offers.length && p.type !== 'referencia')
  .map((p) => ({ productId: p.id, name: p.name, category: p.category, specs: p.specs, priceCents: p.offers[0].priceCents }))
  .sort((a, b) => a.priceCents - b.priceCents);

// current: peças do projeto. Só as com keep === false podem ser substituídas.
function recommend(products, { type, cockpit, strategy = 'auto', budgetCents, current = [] }) {
  const all = slotsFor(type, cockpit);
  const kept = current.filter((c) => c.keep !== false);
  // Peça desmarcada que não terá substituta continua no projeto, então também vale como mantida.
  for (;;) {
    const open = all.filter((slot) => !kept.some((k) => slot.cats.includes(k.category)) && priced(products, slot.cats).length);
    const stay = current.filter((c) => !kept.includes(c) && !open.some((slot) => slot.cats.includes(c.category)));
    if (!stay.length) break;
    kept.push(...stay);
  }

  const missing = [], blocked = [], slots = [];
  const fail = (message) => ({ ok: false, missing, message });
  const conflicts = incompatible(violations(kept, []));
  if (conflicts.length) {
    return fail(`As peças mantidas já são incompatíveis entre si. ${messages(conflicts).join(' ')} Desmarque uma delas.`);
  }
  for (const slot of all) {
    if (kept.some((k) => slot.cats.includes(k.category))) continue;
    const options = priced(products, slot.cats);
    if (!options.length) { missing.push(slot.cats.join(' ou ')); continue; }
    // Qualidade: nota cadastrada (specs.score, 0 a 100); sem ela, a posição no preço.
    options.forEach((o, i) => {
      const score = Number(o.specs.score);
      o.quality = score > 0 ? Math.min(score, 100) / 100 : (i + 1) / options.length;
    });
    const fitting = options.filter((o) => compatible(kept, [o]));
    if (!fitting.length) blocked.push(slot.cats.join(' ou '));
    slots.push({ ...slot, options: fitting });
  }
  if (blocked.length) return fail(`Não há opção compatível com as peças mantidas para: ${blocked.join(', ')}.`);

  // Combinação compatível mais barata (opções em ordem de preço, com poda).
  const rest = slots.map((_, i) => slots.slice(i).reduce((s, slot) => s + slot.options[0].priceCents, 0)).concat(0);
  let cheapest = null, cheapestCost = Infinity, tries = 0;
  const trial = [];
  const walk = (i, cost) => {
    if (i === slots.length) { cheapest = trial.slice(0, i); cheapestCost = cost; return; }
    for (const option of slots[i].options) {
      if (cost + option.priceCents + rest[i + 1] >= cheapestCost || ++tries > 20000) return;
      trial[i] = option;
      if (compatible(kept, trial.slice(0, i + 1))) walk(i + 1, cost + option.priceCents);
    }
  };
  walk(0, 0);
  if (!cheapest) {
    return fail(tries > 20000 ? 'A busca atingiu o limite sem achar uma combinação compatível.'
      : 'Não há combinação compatível com os produtos cadastrados e as peças mantidas.');
  }

  const picks = cheapest;
  const keptCents = kept.reduce((s, k) => s + k.priceCents, 0);
  const total = () => keptCents + picks.reduce((s, p) => s + p.priceCents, 0);
  const spent = (grp) => picks.reduce((s, p, i) => s + (slots[i].grp === grp ? p.priceCents : 0), 0);
  const keptIn = (grp) => kept.reduce((s, k) => s + (isSim(k.category) === (grp === 'sim') ? k.priceCents : 0), 0);
  const invested = (grp) => spent(grp) + keptIn(grp);
  const minimumCents = total();

  for (;;) {
    let best = null;
    slots.forEach((slot, i) => {
      let weight = slot.weight * (BOOST[strategy]?.[slot.cats[0]] ?? BOOST[strategy]?.[slot.grp] ?? 1);
      if (strategy === 'equilibrio' && invested(slot.grp) <= invested(slot.grp === 'pc' ? 'sim' : 'pc')) weight *= 2;
      for (const option of slot.options) {
        const gain = (option.quality - picks[i].quality) * weight;
        const extra = option.priceCents - picks[i].priceCents;
        if (gain <= 0 || total() + extra > budgetCents) continue;
        const next = picks.slice();
        next[i] = option;
        const ratio = gain / Math.max(extra, 1);
        if ((!best || ratio > best.ratio) && compatible(kept, next)) best = { i, option, ratio };
      }
    });
    if (!best) break;
    picks[best.i] = best.option;
  }

  return {
    ok: true, missing, note: NOTES[strategy], minimumCents, totalCents: total(), reservedCents: keptCents,
    shortfallCents: Math.max(0, total() - budgetCents),
    pcCents: spent('pc'), simCents: spent('sim'),
    items: picks.map(({ productId, name, category, priceCents }) => ({ productId, name, category, priceCents })),
    replaces: slots.flatMap((s) => s.cats),
    keptCount: kept.length, unpriced: kept.filter((k) => !k.priceCents).length,
    unverified: messages(violations(kept, picks).filter((r) => r.status === 'nao_verificada'))
  };
}

module.exports = { recommend };
});
