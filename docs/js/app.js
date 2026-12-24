const nav = document.getElementById('nav');
const menu = document.getElementById('menu');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
};

const init = {
  async inicio() {
    const status = document.getElementById('status');
    try {
      const last = loadProjects().find((p) => p.id === storage.get('currentProject', ''));
      const resume = byId('resume');
      if (last) { resume.textContent = `Continuar "${last.name}"`; resume.hidden = false; }
    } catch { /* o aviso de armazenamento aparece nas telas de projeto */ }
    try {
      await api('/health');
      status.textContent = 'Catálogo local carregado neste navegador.';
    } catch {
      status.textContent = 'Não foi possível abrir o catálogo neste navegador. Verifique se o armazenamento está liberado.';
    }
  },
  catalogo: initCatalog,
  produto: initProduct,
  pc: initPcBuilder,
  comparador: initCompare,
  compras: initShopping,
  upgrades: initUpgrades,
  simulador: initSimBuilder,
  novo: initNewProject,
  projetos: initProjects,
  projeto: initEditor,
  configuracoes() {
    byId('backup-projects').addEventListener('click', () => {
      try { download(loadProjects(), 'projetos.json'); }
      catch { byId('message').textContent = STORAGE_ERROR; }
    });
    const accent = document.getElementById('accent');
    accent.value = storage.get('accent', 'azul');
    accent.addEventListener('change', () => {
      storage.set('accent', accent.value);
      document.documentElement.dataset.accent = accent.value;
    });
  }
};

document.documentElement.dataset.accent = storage.get('accent', 'azul');
for (const [route, title] of PAGES.filter(([r]) => r !== 'projeto' && r !== 'produto')) {
  const link = element('a', title);
  link.href = '#' + route;
  nav.append(link);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));
window.addEventListener('hashchange', () => {
  showPage(init);
  document.getElementById('view').focus();
});
showPage(init);
