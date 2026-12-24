// Nomes legíveis e campos usados pelas regras. Compartilhado por catálogo, comparador e listas.
const SPEC_LABELS = {
  socket: 'Socket', memory_type: 'Tipo de memória', form_factor: 'Formato', form_factors: 'Formatos aceitos',
  m2_slots: 'Encaixes M.2', sata_ports: 'Portas SATA', memory_slots: 'Encaixes de memória', max_memory_gb: 'Memória máxima (GB)',
  capacity_gb: 'Capacidade (GB)', modules: 'Módulos no kit', length_mm: 'Comprimento (mm)', recommended_psu_w: 'Fonte recomendada (W)',
  pcie_8pin: 'Conectores PCIe 8 pinos', pcie_16pin: 'Conectores PCIe 16 pinos', tdp_w: 'TDP (W)', max_tdp_w: 'TDP suportado (W)',
  watts: 'Potência (W)', max_gpu_mm: 'Placa de vídeo máxima (mm)', max_cooler_mm: 'Cooler máximo (mm)', sockets: 'Sockets suportados',
  height_mm: 'Altura (mm)', interface: 'Interface', quick_release: 'Encaixe (quick release)', torque_nm: 'Torque (Nm)',
  max_torque_nm: 'Torque suportado (Nm)', score: 'Nota de desempenho (0 a 100)', level: 'Nível'
};
const BASE_FIELDS = {
  cpu: ['socket', 'tdp_w'],
  motherboard: ['socket', 'memory_type', 'form_factor', 'memory_slots', 'max_memory_gb', 'm2_slots', 'sata_ports'],
  ram: ['memory_type', 'capacity_gb', 'modules'],
  gpu: ['length_mm', 'recommended_psu_w', 'tdp_w', 'pcie_8pin', 'pcie_16pin'],
  psu: ['watts', 'pcie_8pin', 'pcie_16pin'],
  case: ['form_factors', 'max_gpu_mm', 'max_cooler_mm'],
  cooler: ['sockets', 'height_mm', 'max_tdp_w'],
  ssd: ['interface', 'capacity_gb'], storage: ['interface', 'capacity_gb'],
  'base-dd': ['quick_release', 'torque_nm', 'level'], 'base-belt-gear': ['quick_release', 'torque_nm', 'level'],
  wheel: ['quick_release', 'level'], pedals: ['level'], 'pedals-loadcell': ['level'], cockpit: ['max_torque_nm', 'level'],
  shifter: ['level'], handbrake: ['level'], seat: ['level']
};
// Todas as categorias aceitam nota: é o que a recomendação usa para comparar desempenho.
const SPEC_FIELDS = Object.fromEntries([...new Set([...Object.keys(BASE_FIELDS), 'monitor', 'keyboard', 'mouse', 'headset',
  'fan', 'mount', 'ultrawide', 'triple', 'vr'])].map((c) => [c, ['score', ...(BASE_FIELDS[c] ?? [])]]));
const SPEC_HINTS = { socket: 'Ex.: AM5', sockets: 'Ex.: AM4,AM5', memory_type: 'Ex.: DDR5', form_factor: 'Ex.: mATX',
  form_factors: 'Ex.: ATX,mATX,ITX', interface: 'M.2 ou SATA', quick_release: 'Mesmo texto na base e no volante' };
const specLabel = (key) => SPEC_LABELS[key] ?? (key.startsWith('fps_') ? `FPS: ${key.slice(4).replace(/_/g, ' ')}` : key);

async function categoryNames() {
  try { return Object.fromEntries((await api('/categories')).map((c) => [c.id, c.name])); }
  catch { return {}; }
}
function emptyState(text, href, action) {
  const box = element('div', '', 'empty');
  const link = element('a', action, 'button');
  link.href = href;
  box.append(element('p', text), link);
  return box;
}
