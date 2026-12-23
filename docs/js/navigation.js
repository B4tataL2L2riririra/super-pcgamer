// [rota, título, etapa em que fica pronto]
const PAGES = [
  ['inicio', 'Início'], ['novo', 'Novo projeto'], ['projetos', 'Meus projetos'], ['projeto', 'Editar projeto'],
  ['pc', 'Configurador de PC'], ['simulador', 'Configurador de simulador'],
  ['catalogo', 'Catálogo'], ['produto', 'Produto'], ['comparador', 'Comparador'], ['compras', 'Lista de compras'], ['upgrades', 'Upgrades'],
  ['configuracoes', 'Configurações']
];

function showPage(init) {
  const [route, title, stage] = PAGES.find(([r]) => r === location.hash.slice(1)) || PAGES[0];
  const view = document.getElementById('view');
  const template = document.getElementById('t-' + route);
  if (template) view.replaceChildren(template.content.cloneNode(true));
  else view.replaceChildren(element('h1', title), element('p', `Este módulo chega na Etapa ${stage}.`, 'muted'));
  for (const link of document.querySelectorAll('nav a')) {
    link.toggleAttribute('aria-current', link.hash === '#' + route);
  }
  document.title = `${title} - PC & Sim Racing Builder`;
  init[route]?.();
}
