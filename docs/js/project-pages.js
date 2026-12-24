const byId = (id) => document.getElementById(id);
const fillSelect = (select, options) =>
  select.append(...Object.entries(options).map(([value, label]) => new Option(label, value)));

function button(label, onClick, className = 'secondary') {
  const el = element('button', label, className);
  el.type = 'button';
  el.addEventListener('click', onClick);
  return el;
}

function download(projects, name) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([JSON.stringify({ version: 1, projects }, null, 1)], { type: 'application/json' }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function openProject(id) {
  storage.set('currentProject', id);
  location.hash = 'projeto';
}

const STORAGE_ERROR = 'Não foi possível ler ou salvar os projetos neste navegador (armazenamento bloqueado, cheio ou corrompido).';

function initNewProject() {
  fillSelect(byId('type'), TYPES);
  byId('create').addEventListener('click', () => {
    const name = byId('name').value.trim();
    if (!name) { byId('message').textContent = 'Dê um nome ao projeto.'; return; }
    try { openProject(createProject({ name, type: byId('type').value }).id); }
    catch { byId('message').textContent = STORAGE_ERROR; }
  });
}

function initProjects() {
  const list = byId('list'), message = byId('message');
  const safe = (fn) => () => { try { fn(); } catch { message.textContent = STORAGE_ERROR; } };

  const notice = element('div', '');
  list.before(notice);
  const downloadRecovery = safe(() => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([JSON.stringify(recoveryData(), null, 1)], { type: 'application/json' }));
    link.download = 'projetos-recuperacao.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });

  const render = safe(() => {
    const projects = loadProjects().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    const problems = recoveryData().length;
    notice.replaceChildren(...(problems ? [
      element('p', `${problems} registro(s) com problema foram separados e preservados. Os demais projetos funcionam normalmente.`),
      button('Baixar dados para recuperação', downloadRecovery)] : []));
    list.replaceChildren(...projects.map((p) => {
      const info = element('div', '');
      info.append(element('strong', p.name), element('div',
        `${TYPES[p.type]}. Orçamento ${money(p.budgetCents)}, selecionado ${money(p.totalCents)} em ${activeItems(p).length} item(ns). Alterado em ${new Date(p.updatedAt).toLocaleDateString('pt-BR')}.`, 'muted'));
      if (p.budgetCents && p.totalCents > p.budgetCents) info.append(element('div', `Acima do orçamento em ${money(p.totalCents - p.budgetCents)}.`, 'warn'));
      const actions = element('div', '', 'actions');
      actions.append(
        button('Abrir', () => openProject(p.id), ''),
        button('Duplicar', safe(() => {
          const current = loadProjects().find((x) => x.id === p.id);
          if (current) duplicateProject(current);
          render();
        })),
        button('Exportar', () => download([p], 'projeto.json')),
        button('Excluir', safe(() => {
          if (confirm(`Excluir "${p.name}"?`)) { removeProject(p.id); render(); }
        })));
      const item = element('li', '');
      item.append(info, actions);
      return item;
    }));
    if (!projects.length) list.append(element('li', 'Nenhum projeto ainda. Crie um em "Novo projeto" ou importe um arquivo.'));
  });

  byId('export-all').addEventListener('click', safe(() => download(loadProjects(), 'projetos.json')));
  byId('files').addEventListener('change', async (event) => {
    const lines = [];
    for (const file of event.target.files) {
      try {
        if (file.size > 5 * 1024 * 1024) throw new Error('maior que 5 MB.');
        const r = importProjects(await file.text());
        lines.push(`${file.name}: ${r.imported} importados, ${r.duplicates} repetidos, ${r.errors} inválidos.`);
      } catch (error) { lines.push(`${file.name}: ${error.message}`); }
    }
    event.target.value = '';
    message.replaceChildren(...lines.map((line) => element('div', line)));
    render();
  });
  watch(list, render);
  render();
}

// Editor: cada alteração é salva na hora.
function initEditor() {
  const message = byId('message'), total = byId('total'), editor = byId('editor');
  const goPc = byId('go-pc'), goSim = byId('go-sim');
  let draft;
  try { draft = openTracked(storage.get('currentProject', '')); }
  catch { message.textContent = STORAGE_ERROR; return; }
  if (!draft) { location.hash = 'projetos'; return; }
  const project = draft.project;
  fillSelect(byId('type'), TYPES);
  fillSelect(byId('strategy'), STRATEGIES);
  const fields = { name: 'name', type: 'type', strategy: 'strategy', notes: 'notes', budget: 'budgetCents' };
  const inputs = Object.fromEntries(Object.keys(fields).map((id) => [id, byId(id)]));
  const typingIn = () => Object.keys(inputs).find((id) => inputs[id] === document.activeElement && isTyping(inputs[id]));

  function paint(skip) {
    for (const [id, key] of Object.entries(fields)) {
      if (id !== skip) inputs[id].value = key === 'budgetCents' ? project.budgetCents / 100 : project[key];
    }
    total.textContent = money(project.totalCents);
    const rest = project.budgetCents - project.totalCents;
    const info = byId('budget-info');
    info.className = project.budgetCents && rest < 0 ? 'warn' : 'muted';
    info.textContent = !project.budgetCents ? 'Defina um orçamento para acompanhar o saldo e pedir recomendações.'
      : rest >= 0 ? `Restam ${money(rest)} de ${money(project.budgetCents)}.` : `${money(-rest)} acima do orçamento de ${money(project.budgetCents)}.`;
    if (project.type === 'ambos') info.textContent += ` PC ${money(sumPrices(project.components))}, simulador ${money(sumPrices(project.equipment))}.`;
    const hidden = project.components.length + project.equipment.length - activeItems(project).length;
    if (hidden) info.textContent += ` ${hidden} item(ns) do outro tipo seguem guardados, fora do total.`;
    total.parentElement.style.setProperty('--used', project.budgetCents ? Math.min(100, project.totalCents / project.budgetCents * 100) + '%' : '0%');
    goPc.hidden = project.type === 'sim';
    goSim.hidden = project.type === 'pc';
  }

  let paintKeep = () => {};

  // O campo em que a pessoa está digitando não é substituído.
  function refresh() {
    const typing = typingIn();
    try {
      const result = draft.sync(typing ? [fields[typing]] : []);
      report(project.id, result);
      if (!result.deleted) { paint(typing); paintKeep(); }
    } catch { message.textContent = STORAGE_ERROR; }
  }

  paint();
  showNotices();
  watch(editor, refresh);
  paintKeep = initAdvisor(draft, (patch) => { const result = saveDraft(draft, patch, message); refresh(); return result; });
  editor.addEventListener('input', (event) => {
    const { id, value } = event.target;
    if (id === 'name' && !value.trim()) { message.textContent = 'O nome não pode ficar vazio; mantive o anterior.'; return; }
    const stored = id === 'budget' ? Math.max(0, Math.round(Number(value) * 100) || 0) : value;
    saveDraft(draft, { [fields[id]]: stored }, message);
    refresh();
  });
}
