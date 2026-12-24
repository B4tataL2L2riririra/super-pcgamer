// Avisos de conflito e exclusão, e atualização das telas quando outra aba grava.
const drafts = new Map(), lost = new Map(); // id -> projeto visto por esta aba
const UNIT_LABELS = { name: 'Nome', type: 'Tipo', budgetCents: 'Orçamento', strategy: 'Estratégia', notes: 'Observações',
  'sim:modality': 'Modalidade', 'sim:level': 'Nível', 'sim:cockpit': 'Cockpit', order: 'Ordem dos upgrades' };
const LIST_LABELS = { components: 'Peça de PC', equipment: 'Equipamento', upgrades: 'Upgrade' };

function describe(key, value) {
  if (key === 'budgetCents') return money(value);
  if (key.includes(':') && Array.isArray(value)) {
    return value.map((i) => `${i.name}, ${money(i.priceCents)}${i.bought ? ', comprado' : ''}${i.store ? ', ' + i.store : ''}`).join('; ') || 'nenhuma';
  }
  return String(value) || '(vazio)';
}

function openTracked(id) {
  const draft = openDraft(id);
  if (draft) drafts.set(id, draft.project);
  return draft;
}

function report(id, result) {
  if (result.deleted && drafts.has(id)) lost.set(id, drafts.get(id));
  showNotices();
}

function saveDraft(draft, patch, message) {
  try {
    const result = draft.save(patch);
    message.textContent = result.deleted ? 'Este projeto foi excluído em outra aba. Nada foi gravado.'
      : result.conflict ? 'Conflito com outra aba: esta alteração ainda não foi gravada.' : 'Salvo.';
    report(draft.project.id, result);
    return result;
  } catch {
    message.textContent = STORAGE_ERROR;
    return { failed: true };
  }
}

const changedHere = () => window.dispatchEvent(new Event('projects-changed'));

function showNotices() {
  let box = document.getElementById('notices');
  if (!box) {
    box = element('div', '', 'notices');
    box.id = 'notices';
    box.setAttribute('role', 'alert');
    document.body.append(box);
  }
  const cards = [];
  const card = (text, ...buttons) => {
    const el = element('div', '');
    const actions = element('div', '', 'actions');
    actions.append(...buttons);
    el.append(element('p', text), actions);
    cards.push(el);
  };
  try {
    const all = loadProjects();
    for (const [id, mine] of drafts) {
      const latest = all.find((p) => p.id === id);
      const conflicts = Object.entries(pending.get(id) ?? {});
      if (!latest) {
        if (!lost.has(id) && !conflicts.length) continue;
        const copy = lost.get(id) ?? mine;
        const forget = () => { lost.delete(id); drafts.delete(id); pending.delete(id); showNotices(); };
        card(`O projeto "${copy.name}" foi excluído em outra aba.`,
          button('Salvar como cópia', () => {
            try {
              const created = createProject({ ...copy, name: `${copy.name.slice(0, 90)} (cópia)` });
              forget();
              openProject(created.id);
              changedHere();
            } catch { card(STORAGE_ERROR); }
          }, ''),
          button('Descartar', forget));
        continue;
      }
      for (const [key, value] of conflicts) {
        const [list, category] = key.split(':');
        const label = UNIT_LABELS[key] ?? `${LIST_LABELS[list]} (${category})`;
        const theirs = getUnit(latest, key);
        const choose = (useMine) => () => {
          try { resolveConflict(id, key, useMine, JSON.stringify(theirs)); }
          catch { alert(STORAGE_ERROR); }
          changedHere();
          showNotices();
        };
        card(`Conflito em "${latest.name}", ${label}. Outra aba: ${describe(key, theirs)}. Sua versão: ${describe(key, value)}.`,
          button('Usar a minha', choose(true), ''), button('Usar a da outra aba', choose(false)));
      }
    }
  } catch { card(STORAGE_ERROR); }
  box.replaceChildren(...cards);
}

const isTyping = (el) => !!el && (el.tagName === 'TEXTAREA' ||
  (el.tagName === 'INPUT' && !['checkbox', 'file', 'search'].includes(el.type)));

// Chama refresh quando algo muda, enquanto "node" estiver na tela.
function watch(node, refresh) {
  const events = ['storage', 'projects-changed', 'focusout'];
  const handler = (event) => {
    if (!node.isConnected) return events.forEach((e) => window.removeEventListener(e, handler));
    if (event.type === 'storage' && event.key && event.key !== 'projects') return;
    setTimeout(() => { if (node.isConnected) { refresh(event.type); showNotices(); } }, 0);
  };
  events.forEach((e) => window.addEventListener(e, handler));
}

window.addEventListener('storage', showNotices);
window.addEventListener('beforeunload', (event) => {
  if ([...pending.values()].some((c) => Object.keys(c).length) || lost.size) event.preventDefault();
});
