// Recomendação: entre as montagens compatíveis que cabem no orçamento, procura a de maior valor.
// Cada categoria tem uma fatia de referência do orçamento; gastar além dela rende cada vez menos.
const { check } = require('./compatibility');
const { num } = require('../utils/validate');

const LEVELS = ['basico', 'intermediario', 'avancado', 'entusiasta', 'profissional'];
const levelOf = (v) => LEVELS.indexOf(String(v ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase());
// Itens que o simulador apenas recomenda: entram só se couberem no orçamento.
const extrasFor = (modality, cockpit) => [
  ...(['rally', 'drift', 'stock'].includes(modality) ? [['shifter', 3]] : []),
  ...(['rally', 'drift'].includes(modality) ? [['handbrake', 2]] : []),
  ...(cockpit === 'modular' ? [['seat', 3], ['mount', 2]] : [])];

// [categorias, fatia de referência dentro do grupo]
const PC = [['cpu', 20], ['gpu', 36], ['motherboard', 11], ['ram', 8], ['ssd', 7], ['psu', 7], ['case', 5], ['monitor', 14]];
const SIM = [['base-dd,base-belt-gear', 32], ['wheel', 13], ['pedals,pedals-loadcell', 22], ['cockpit', 18]];
// Multiplicadores de cada estratégia.
const BOOST = {
  desempenho: { gpu: 1.5, cpu: 1.3 },
  simulacao: { sim: 1.6, monitor: 1.3 }
};
const NOTES = {
  auto: 'Automático: o orçamento é dividido pela importância de cada peça (placa de vídeo e processador primeiro no PC; base e pedais no simulador).',
  desempenho: 'Desempenho: processador e placa de vídeo recebem uma fatia maior.',
  equilibrio: 'Equilíbrio: PC e simulador recebem fatias iguais do orçamento.',
  simulacao: 'Simulação: equipamentos do simulador e monitor recebem uma fatia maior.'
};

function slotsFor(type, cockpit) {
  const slots = [];
  const add = (grp, list) => list.forEach(([cats, weight]) => slots.push({ grp, cats: cats.split(','), weight }));
  if (type !== 'sim') add('pc', PC);
  if (type !== 'pc') add('sim', SIM.filter(([c]) => c !== 'cockpit' || cockpit !== 'personalizado'));
  if (type === 'sim') add('sim', [['ultrawide,triple,vr', 16]]);
  return slots;
}

// Mesmas regras do configurador. Itens repetidos na categoria também são conferidos.
function violations(kept, picks) {
  const list = [...kept, ...picks.filter((p) => p && !p.none)];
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
const priced = (products, cats) => products
  .filter((p) => cats.includes(p.category) && p.offers.length && p.type !== 'referencia')
  .map((p) => ({ productId: p.id, name: p.name, category: p.category, specs: p.specs, priceCents: p.offers[0].priceCents }))
  .sort((a, b) => a.priceCents - b.priceCents);

const scoreOf = (o) => { const n = num(o.specs.score); return n > 0 && n <= 100 ? n : 0; };

// Valor de cada opção, de 0 a ~1,3. Com "score" (2 ou mais na categoria), vale o desempenho; quem não tem
// nota recebe uma estimada pelo preço. Sem notas, o preço é comparado à fatia da categoria: até ela
// o ganho é alto, acima dela é pequeno (um gabinete caro não passa na frente de uma placa de vídeo).
function rate(options, target) {
  const scored = options.filter((o) => scoreOf(o)).sort((a, b) => a.priceCents - b.priceCents);
  if (scored.length < 2) {
    for (const o of options) {
      const x = o.priceCents / Math.max(target, 1);
      o.utility = x <= 1 ? Math.sqrt(x) : 1 + 0.15 * Math.min(Math.sqrt(x - 1), 2);
    }
    return false;
  }
  const estimate = (price) => {
    const high = scored.findIndex((o) => o.priceCents >= price);
    if (high === 0) return scoreOf(scored[0]) * price / Math.max(scored[0].priceCents, 1);
    if (high < 0) return scoreOf(scored[scored.length - 1]);
    const a = scored[high - 1], b = scored[high];
    return scoreOf(a) + (scoreOf(b) - scoreOf(a)) * (price - a.priceCents) / Math.max(b.priceCents - a.priceCents, 1);
  };
  for (const o of options) o.utility = Math.sqrt((scoreOf(o) || estimate(o.priceCents)) / 100) * 1.15;
  return true;
}

// Processador e placa de vídeo muito desiguais (mais de 25 pontos) perdem valor.
function bottleneck(kept, picks) {
  const list = [...kept, ...picks.filter(Boolean)];
  const a = list.find((c) => c.category === 'cpu'), b = list.find((c) => c.category === 'gpu');
  if (!a || !b || !scoreOf(a) || !scoreOf(b)) return 0;
  return Math.max(0, Math.abs(scoreOf(a) - scoreOf(b)) - 25) / 100 * 0.4;
}

// Maior valor dentro do limite: trocas simples e em par (ex.: processador + placa-mãe) e depois
// busca com poda. Devolve se a busca foi completa (resultado comprovadamente o melhor).
function optimize(slots, kept, start, limit) {
  // Entre valores iguais, prefere menos dados faltando e menor preço.
  const worth = (picks) => {
    const found = violations(kept, picks);
    if (incompatible(found).length) return -Infinity;
    return picks.reduce((s, p, i) => s + slots[i].weight * p.utility, 0) - bottleneck(kept, picks) -
      0.002 * found.filter((r) => r.status === 'nao_verificada').length;
  };
  const costOf = (picks) => picks.reduce((s, p) => s + p.priceCents, 0);
  let best = start.slice(), bestValue = worth(best), bestCost = costOf(best), checks = 0;
  const consider = (picks) => {
    const cost = costOf(picks);
    if (cost > limit || checks > 120000) return false;
    checks++;
    const value = worth(picks);
    if (value > bestValue + 1e-9 || (value > bestValue - 1e-9 && cost < bestCost)) {
      best = picks.slice(); bestValue = value; bestCost = cost;
      return true;
    }
    return false;
  };
  const gain = (i, o) => slots[i].weight * (o.utility - best[i].utility);
  for (let improved = true; improved;) {
    improved = false;
    for (let i = 0; i < slots.length; i++) {
      for (const o of slots[i].options) {
        const next = best.slice(); next[i] = o;
        if (consider(next)) improved = true;
      }
    }
    if (improved) continue;
    for (let i = 0; i < slots.length && !improved; i++) {
      for (let j = i + 1; j < slots.length && !improved; j++) {
        for (const a of slots[i].options) {
          for (const b of slots[j].options) {
            if (gain(i, a) + gain(j, b) <= 0) continue;
            const next = best.slice(); next[i] = a; next[j] = b;
            if (consider(next)) improved = true;
          }
        }
      }
    }
  }

  // Limite superior: cada troca da fronteira custo x valor, da mais rentável à menos.
  const order = slots.map((_, i) => i).sort((a, b) => slots[b].weight - slots[a].weight);
  const steps = [], floor = [], base = [];
  order.forEach((i, depth) => {
    const points = slots[i].options.map((o) => [o.priceCents, slots[i].weight * o.utility])
      .sort((a, b) => a[0] - b[0] || b[1] - a[1]);
    const hull = [points[0]];
    for (const p of points.slice(1)) {
      if (p[1] <= hull[hull.length - 1][1]) continue;
      while (hull.length > 1) {
        const [x1, y1] = hull[hull.length - 2], [x2, y2] = hull[hull.length - 1];
        if ((y2 - y1) * (p[0] - x1) <= (p[1] - y1) * (x2 - x1)) hull.pop(); else break;
      }
      hull.push(p);
    }
    floor[depth] = hull[0][0];
    base[depth] = hull[0][1];
    for (let k = 1; k < hull.length; k++) steps.push({ depth, cost: hull[k][0] - hull[k - 1][0], value: hull[k][1] - hull[k - 1][1] });
  });
  steps.sort((a, b) => b.value / Math.max(b.cost, 1) - a.value / Math.max(a.cost, 1));
  const bound = (depth, left) => {
    let value = 0;
    for (let d = depth; d < order.length; d++) { left -= floor[d]; value += base[d]; }
    if (left < 0) return -Infinity;
    for (const step of steps) {
      if (step.depth < depth) continue;
      if (step.cost > left) return value + step.value * left / step.cost;
      left -= step.cost; value += step.value;
    }
    return value;
  };
  const picks = new Array(slots.length);
  let nodes = 0, complete = true;
  const walk = (depth, cost, value) => {
    if (depth === order.length) { consider(picks); return; }
    const i = order[depth];
    for (const option of slots[i].ranked) {
      if (++nodes > 60000 || checks > 120000) { complete = false; return; }
      const total = cost + option.priceCents, sum = value + slots[i].weight * option.utility;
      if (total > limit || sum + bound(depth + 1, limit - total) <= bestValue + 1e-9) continue;
      picks[i] = option;
      if (compatible(kept, picks)) walk(depth + 1, total, sum);
      picks[i] = undefined;
    }
  };
  walk(0, 0, 0);
  return { picks: best, complete };
}

// current: peças do projeto. Só as com keep === false podem ser substituídas.
function recommend(products, { type, cockpit, modality, level, strategy = 'auto', budgetCents, current = [] }) {
  const all = slotsFor(type, cockpit);
  const kept = current.filter((c) => c.keep !== false);
  // Peça desmarcada que não terá substituta continua no projeto, então também vale como mantida.
  for (;;) {
    const open = all.filter((slot) => !kept.some((k) => slot.cats.includes(k.category)) && priced(products, slot.cats).length);
    const stay = current.filter((c) => !kept.includes(c) && !open.some((slot) => slot.cats.includes(c.category)));
    if (!stay.length) break;
    kept.push(...stay);
  }

  const extras = type === 'pc' ? [] : extrasFor(modality, cockpit)
    .filter(([c]) => !current.some((i) => i.category === c));
  const missing = [], blocked = [], slots = [], above = [];
  const fail = (message) => ({ ok: false, missing, message });
  const conflicts = incompatible(violations(kept, []));
  if (conflicts.length) {
    return fail(`As peças mantidas já são incompatíveis entre si. ${messages(conflicts).join(' ')} Desmarque uma delas.`);
  }
  for (const slot of all) {
    if (kept.some((k) => slot.cats.includes(k.category))) continue;
    const options = priced(products, slot.cats);
    if (!options.length) { missing.push(slot.cats.join(' ou ')); continue; }
    let fitting = options.filter((o) => compatible(kept, [o]));
    if (!fitting.length) blocked.push(slot.cats.join(' ou '));
    // Nível do simulador é um teto; se nada couber nele, considera os de cima e avisa.
    const max = levelOf(level);
    if (slot.grp === 'sim' && max >= 0 && fitting.length) {
      const within = fitting.filter((o) => levelOf(o.specs.level) <= max);
      if (within.length) fitting = within; else above.push(slot.cats.join(' ou '));
    }
    slots.push({ ...slot, options: fitting });
  }
  for (const [category, weight] of extras) {
    const options = priced(products, [category]).filter((o) => compatible(kept, [o]));
    if (!options.length) continue;
    const none = { none: true, category: '', specs: {}, priceCents: 0, utility: 0 };
    slots.push({ grp: 'sim', cats: [category], weight, options: [none, ...options] });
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

  const keptCents = kept.reduce((s, k) => s + k.priceCents, 0);

  // Fatia de cada categoria: PC e simulador dividem o orçamento (60/40, ou 50/50 em Equilíbrio).
  const boost = (slot) => BOOST[strategy]?.[slot.cats[0]] ?? BOOST[strategy]?.[slot.grp] ?? 1;
  const extraWeight = { shifter: 7, handbrake: 4, seat: 7, mount: 4 };
  const groups = type === 'ambos' ? (strategy === 'equilibrio' ? { pc: 0.5, sim: 0.5 } : { pc: 0.6, sim: 0.4 }) : { pc: 1, sim: 1 };
  if (type === 'ambos' && strategy === 'simulacao') Object.assign(groups, { pc: 0.5, sim: 0.5 });
  const sumOf = (grp) => all.filter((s) => s.grp === grp).reduce((s, slot) => s + slot.weight * boost(slot), 0);
  const byPrice = [];
  for (const slot of slots) {
    const extra = slot.options[0].none;
    const share = groups[slot.grp] * (extra ? extraWeight[slot.cats[0]] : slot.weight) * boost(slot) / sumOf(slot.grp);
    slot.weight = share;
    const options = slot.options.filter((o) => !o.none);
    if (!rate(options, share * budgetCents) && options.length > 1) byPrice.push(slot.cats.join(' ou '));
    slot.ranked = slot.options.slice().sort((a, b) => b.utility - a.utility || a.priceCents - b.priceCents);
  }

  const minimumCents = keptCents + cheapest.reduce((s, p) => s + p.priceCents, 0);
  const { picks, complete } = minimumCents <= budgetCents
    ? optimize(slots, kept, cheapest, budgetCents - keptCents)
    : { picks: cheapest, complete: true };
  const total = () => keptCents + picks.reduce((s, p) => s + p.priceCents, 0);
  const spent = (grp) => picks.reduce((s, p, i) => s + (slots[i].grp === grp ? p.priceCents : 0), 0);

  return {
    ok: true, missing, above, byPrice, complete, note: NOTES[strategy], minimumCents, totalCents: total(), reservedCents: keptCents,
    shortfallCents: Math.max(0, total() - budgetCents),
    pcCents: spent('pc'), simCents: spent('sim'),
    items: picks.filter((p) => !p.none).map(({ productId, name, category, priceCents }) => ({ productId, name, category, priceCents })),
    replaces: slots.filter((_, i) => !picks[i].none).flatMap((s) => s.cats),
    keptCount: kept.length, unpriced: kept.filter((k) => !k.priceCents).length,
    unverified: messages(violations(kept, picks).filter((r) => r.status === 'nao_verificada'))
  };
}

module.exports = { recommend };
