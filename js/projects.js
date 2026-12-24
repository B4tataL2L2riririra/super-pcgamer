// Projetos pessoais: ficam só no localStorage deste navegador.
const KEY = 'projects';
const TYPES = { pc: 'PC Gamer', sim: 'Simulador de corrida', ambos: 'PC Gamer + Simulador' };
const STRATEGIES = { auto: 'Automático', desempenho: 'Melhor desempenho geral',
  equilibrio: 'Equilíbrio', simulacao: 'Experiência de simulação' };

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const int = (v) => (Number.isSafeInteger(v) && v >= 0 ? v : 0);
const date = (v) => (typeof v === 'string' && !Number.isNaN(Date.parse(v)) ? v : new Date().toISOString());

// Itens do tipo atual do projeto. Os do outro tipo ficam guardados, fora do total.
const activeItems = (p) => [...(p.type === 'sim' ? [] : p.components), ...(p.type === 'pc' ? [] : p.equipment)];
const sumPrices = (items) => items.reduce((sum, i) => sum + i.priceCents, 0);

// Copia só campos conhecidos; tudo que vem de arquivo passa por aqui.
function clean(p) {
  if (!p || typeof p !== 'object' || !str(p.name, 100) || !Object.hasOwn(TYPES, p.type)) {
    throw new Error('projeto sem nome ou com tipo inválido.');
  }
  const items = (list) => (Array.isArray(list) ? list.slice(0, 100) : [])
    .filter((i) => i && str(i.name, 150))
    .map((i) => ({ productId: int(i.productId) || null, name: str(i.name, 150),
      category: str(i.category, 40), priceCents: int(i.priceCents), bought: i.bought === true,
      store: str(i.store, 80), url: /^https?:\/\//i.test(str(i.url, 500)) ? str(i.url, 500) : '',
      freightCents: Number.isSafeInteger(i.freightCents) && i.freightCents >= 0 ? i.freightCents : null,
      benefit: str(i.benefit, 200), ...(i.own === true && { own: true }) }));
  const components = items(p.components), equipment = items(p.equipment);
  return {
    id: str(p.id, 40) || newId(), name: str(p.name, 100), type: p.type,
    budgetCents: int(p.budgetCents),
    strategy: Object.hasOwn(STRATEGIES, p.strategy) ? p.strategy : 'auto',
    components, equipment, upgrades: items(p.upgrades),
    sim: { modality: str(p.sim?.modality, 20) || 'geral', level: str(p.sim?.level, 20) || 'basico',
      cockpit: str(p.sim?.cockpit, 20) || 'completo' },
    totalCents: sumPrices(activeItems({ type: p.type, components, equipment })),
    alerts: (Array.isArray(p.alerts) ? p.alerts : []).map((a) => str(a, 300)).filter(Boolean).slice(0, 50),
    notes: str(p.notes, 2000), createdAt: date(p.createdAt), updatedAt: date(p.updatedAt)
  };
}

const RECOVERY_KEY = 'projects_recovery';

// id estável para projeto válido gravado sem id (antes mudava a cada leitura).
function fallbackId(entry, index) {
  let hash = 0;
  for (const c of JSON.stringify(entry)) hash = (hash * 31 + c.charCodeAt(0)) >>> 0;
  return `semid-${index}-${hash.toString(36)}`;
}

// Separa, um a um, o que dá para usar do que está com problema. Só lê.
function readStore() {
  const raw = localStorage.getItem(KEY);
  const store = { valid: [], invalid: [], problems: [] };
  if (!raw) return store;
  let list;
  try { list = JSON.parse(raw); } catch { /* ilegível */ }
  if (!Array.isArray(list)) {
    store.unreadable = true;
    store.problems.push(raw);
    return store;
  }
  list.forEach((entry, index) => {
    try {
      store.valid.push(clean(str(entry?.id, 40) ? entry : { ...entry, id: fallbackId(entry, index) }));
    } catch {
      store.invalid.push(entry);
      store.problems.push(JSON.stringify(entry));
    }
  });
  return store;
}

// Cópias de recuperação: só acrescenta, nunca apaga nem repete.
function recoveryCopies() {
  const raw = localStorage.getItem(RECOVERY_KEY);
  if (!raw) return [];
  try {
    const list = JSON.parse(raw);
    if (Array.isArray(list)) return list;
  } catch { /* mantém o texto antigo como uma cópia */ }
  return [raw];
}

function preserve(problems) {
  const copies = recoveryCopies();
  const fresh = [...new Set(problems)].filter((text) => !copies.includes(text));
  if (fresh.length) localStorage.setItem(RECOVERY_KEY, JSON.stringify([...copies, ...fresh]));
}

function loadProjects() {
  const { valid, problems } = readStore();
  // Falha na cópia não impede de ver os projetos; a gravação tenta de novo.
  try { preserve(problems); } catch { /* sem espaço */ }
  return valid;
}

// Os inválidos continuam na chave principal. Se a cópia falhar, nada é gravado.
function saveProjects(list) {
  const { invalid, problems } = readStore();
  preserve(problems);
  localStorage.setItem(KEY, JSON.stringify([...list, ...invalid]));
}

const recoveryData = () => [...new Set([...recoveryCopies(), ...readStore().problems])];

// Só cria: sempre com id novo. Para alterar um projeto existente use openDraft().
function createProject(data) {
  const now = new Date().toISOString();
  const created = clean({ ...data, id: newId(), createdAt: now, updatedAt: now });
  saveProjects([...loadProjects(), created]);
  return created;
}

const duplicateProject = (project) =>
  createProject({ ...project, name: `${project.name.slice(0, 90)} (cópia)` });

function findProject(id) {
  const found = loadProjects().find((p) => p.id === id);
  if (!found && readStore().unreadable) throw new Error('armazenamento ilegível.');
  return found;
}

function writeProject(project) {
  const saved = clean({ ...project, updatedAt: new Date().toISOString() });
  saveProjects(loadProjects().map((p) => (p.id === saved.id ? saved : p)));
}

// Combinação em três vias. "Unidade" é um campo, um campo do simulador, ou as
// peças de uma categoria em uma lista. "order" é a ordem do roteiro de upgrades.
const FIELDS = ['name', 'type', 'budgetCents', 'strategy', 'notes', 'sim:modality', 'sim:level', 'sim:cockpit'];
const LISTS = ['components', 'equipment', 'upgrades'];
const categoriesOf = (list) => [...new Set(list.map((i) => i.category))];
const unitKeys = (...projects) => [...new Set([...FIELDS, ...LISTS.flatMap((list) =>
  projects.flatMap((p) => categoriesOf(p[list])).map((c) => `${list}:${c}`)), 'order'])];

function getUnit(project, key) {
  if (key === 'order') return categoriesOf(project.upgrades);
  const [a, b] = key.split(':');
  if (b === undefined) return project[a];
  return a === 'sim' ? project.sim[b] : project[a].filter((i) => i.category === b);
}

function setUnit(project, key, value) {
  const [a, b] = key.split(':');
  if (key === 'order') {
    const at = (i) => (value.indexOf(i.category) + 1) || value.length + 1;
    project.upgrades = [...project.upgrades].sort((x, y) => at(x) - at(y));
  } else if (b === undefined) project[a] = value;
  else if (a === 'sim') project.sim = { ...project.sim, [b]: value };
  else {
    const at = project[a].findIndex((i) => i.category === b);
    const rest = project[a].filter((i) => i.category !== b);
    rest.splice(at < 0 ? rest.length : at, 0, ...value);
    project[a] = rest;
  }
}

function sameUnit(p, q, key) {
  let a = getUnit(p, key), b = getUnit(q, key);
  if (key === 'order') [a, b] = [a.filter((c) => b.includes(c)), b.filter((c) => a.includes(c))];
  return JSON.stringify(a) === JSON.stringify(b);
}

const retotal = (p) => { p.totalCents = sumPrices(activeItems(p)); };

// Renomear no catálogo não desfaz o vínculo: atualiza o nome nos projetos deste navegador.
function renameProduct(productId, from, to) {
  if (from === to) return;
  const list = loadProjects();
  let changed = false;
  for (const project of list) {
    for (const item of LISTS.flatMap((key) => project[key])) {
      if (item.productId === productId && item.name === from) { item.name = to; changed = true; }
    }
  }
  if (changed) saveProjects(list);
}
const pending = new Map(); // id -> { unidade: valor local ainda não gravado (conflito) }

// "project" é sempre o que a tela mostra; só o que ela mudar em relação a isso é gravado.
function openDraft(id) {
  const project = findProject(id);
  if (!project) return null;
  if (!pending.has(id)) pending.set(id, {});
  const conflicts = pending.get(id);
  for (const [key, value] of Object.entries(conflicts)) setUnit(project, key, value);
  retotal(project);

  return {
    project,
    save(patch) {
      const next = clean({ ...project, ...patch });
      const changed = unitKeys(project, next).filter((k) => !sameUnit(project, next, k));
      const latest = findProject(id);
      if (!latest) { Object.assign(project, next); return { deleted: true }; }
      const merged = clean(latest);
      for (const k of changed) {
        if (sameUnit(latest, next, k)) delete conflicts[k];
        else if (!(k in conflicts) && sameUnit(latest, project, k)) setUnit(merged, k, getUnit(next, k));
        else conflicts[k] = getUnit(next, k);
      }
      if (JSON.stringify(clean(merged)) !== JSON.stringify(latest)) writeProject(merged);
      for (const k of changed) setUnit(project, k, getUnit(next, k));
      retotal(project);
      return { conflict: changed.some((k) => k in conflicts) };
    },
    // Traz o que mudou fora daqui, sem tocar em "skip" nem em conflitos.
    sync(skip = []) {
      const latest = findProject(id);
      if (!latest) return { deleted: true };
      let changed = false;
      for (const k of unitKeys(project, latest)) {
        if (skip.includes(k) || k in conflicts || sameUnit(project, latest, k)) continue;
        setUnit(project, k, getUnit(latest, k));
        changed = true;
      }
      Object.assign(project, { alerts: latest.alerts, updatedAt: latest.updatedAt });
      retotal(project);
      return { changed };
    }
  };
}

// "seen" é o valor da outra aba que a pessoa viu ao escolher.
function resolveConflict(id, key, useMine, seen) {
  const latest = findProject(id);
  if (!latest) return 'deleted';
  if (JSON.stringify(getUnit(latest, key)) !== seen) return 'changed';
  if (useMine) { setUnit(latest, key, pending.get(id)[key]); writeProject(latest); }
  delete pending.get(id)[key];
  return 'ok';
}

// Alertas só valem para as peças que foram de fato verificadas.
const itemsSignature = (p) => JSON.stringify([p.components, p.equipment]
  .map((list) => list.map((i) => [i.category, i.productId, i.name]).sort()));

function saveAlerts(id, signature, alerts) {
  const latest = findProject(id);
  if (!latest || itemsSignature(latest) !== signature) return;
  const next = clean({ ...latest, alerts });
  if (JSON.stringify(next.alerts) !== JSON.stringify(latest.alerts)) {
    saveProjects(loadProjects().map((p) => (p.id === id ? next : p)));
  }
}

const removeProject = (id) => saveProjects(loadProjects().filter((p) => p.id !== id));

// Ignora repetidos; mesmo id com conteúdo diferente entra como cópia.
function importProjects(text) {
  let data;
  try { data = JSON.parse(text); } catch { throw new Error('JSON inválido.'); }
  if (!Array.isArray(data?.projects) || data.projects.length > 200) {
    throw new Error('o arquivo precisa ter "projects" com até 200 itens.');
  }
  const list = loadProjects();
  const signature = (p) => JSON.stringify([p.name, p.createdAt, p.updatedAt, p.type, p.budgetCents,
    p.strategy, p.notes, p.components, p.equipment, p.sim, p.upgrades]);
  const report = { imported: 0, duplicates: 0, errors: 0 };
  for (const item of data.projects) {
    let project;
    try { project = clean(item); } catch { report.errors++; continue; }
    if (list.some((p) => signature(p) === signature(project))) { report.duplicates++; continue; }
    if (list.some((p) => p.id === project.id)) project.id = newId();
    list.push(project);
    report.imported++;
  }
  saveProjects(list);
  return report;
}

if (typeof module !== 'undefined') {
  module.exports = { clean, loadProjects, createProject, duplicateProject, removeProject, importProjects, recoveryData,
    openDraft, resolveConflict, saveAlerts, itemsSignature, activeItems, renameProduct };
}
