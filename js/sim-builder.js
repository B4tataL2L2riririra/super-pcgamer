const MODALITIES = { geral: 'Simulação geral', gt: 'GT', formula: 'Fórmula', rally: 'Rally', drift: 'Drift', stock: 'Stock Car', kart: 'Kart' };
const LEVELS = { basico: 'Básico', intermediario: 'Intermediário', avancado: 'Avançado', entusiasta: 'Entusiasta', profissional: 'Profissional' };
const COCKPITS = { completo: 'Cockpit completo', modular: 'Estrutura modular', personalizado: 'Estrutura personalizada' };

// Devolve o que falta e o que a instalação exige, a partir das categorias escolhidas.
function simRequirements({ modality, cockpit }, equipment, components = []) {
  const chosen = new Set(equipment.map((i) => i.category));
  const hasMonitor = components.some((i) => i.category === 'monitor');
  const out = [];
  const need = (label, categories, kind = 'Necessário') => {
    if (!categories.some((c) => chosen.has(c))) out.push(`${kind}: ${label}.`);
  };
  need('base do volante', ['base-dd', 'base-belt-gear']);
  need('volante', ['wheel']);
  need('pedais', ['pedals', 'pedals-loadcell']);
  if (!hasMonitor) need('monitor ou VR', ['ultrawide', 'triple', 'vr'], 'Necessário (se o projeto não tiver monitor do PC)');
  if (cockpit !== 'personalizado') need('cockpit', ['cockpit']);
  if (cockpit === 'modular') { need('banco', ['seat'], 'Recomendado'); need('suportes', ['mount'], 'Recomendado'); }
  if (['rally', 'drift', 'stock'].includes(modality)) need('câmbio', ['shifter'], 'Recomendado');
  if (['rally', 'drift'].includes(modality)) need('freio de mão', ['handbrake'], 'Recomendado');
  if (cockpit === 'personalizado') out.push('Instalação: a estrutura própria precisa ser rígida e ter furação para base, pedais e banco.');
  if (chosen.has('base-dd')) out.push('Instalação: base Direct Drive exige fixação firme e tomada livre.');
  if (chosen.has('triple')) out.push('Instalação: Triple Screen exige três saídas de vídeo, mais espaço e desempenho da placa de vídeo. Informe o preço do conjunto.');
  if (chosen.has('vr')) out.push('Instalação: confira os requisitos do VR para a sua placa de vídeo.');
  if (chosen.has('motion')) out.push('Instalação: movimento (ex.: 6DOF) é um sistema à parte. Verifique carga suportada, área livre, rede elétrica e montagem com o fabricante.');
  return out;
}

async function initSimBuilder() {
  const fields = { modality: MODALITIES, level: LEVELS, cockpit: COCKPITS };
  for (const [id, options] of Object.entries(fields)) fillSelect(byId(id), options);
  await initBuilder('sim', 'equipment', (project, save) => {
    const update = () => {
      for (const id of Object.keys(fields)) byId(id).value = project().sim[id];
      byId('requirements').replaceChildren(
        ...simRequirements(project().sim, project().equipment, project().type === 'ambos' ? project().components : [])
          .map((text) => element('li', text)));
    };
    for (const id of Object.keys(fields)) {
      byId(id).onchange = () => { save({ sim: { ...project().sim, [id]: byId(id).value } }); update(); };
    }
    return update;
  });
}

if (typeof module !== 'undefined') module.exports = { simRequirements };
