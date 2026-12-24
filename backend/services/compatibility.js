// Regras explícitas. Sem dado suficiente, o resultado é "nao_verificada".
const { num } = require('../utils/validate');
const has = (...v) => v.every((x) => x !== undefined && x !== '');
// Grafias equivalentes: "Micro-ATX" = "mATX", "Mini ITX" = "ITX".
const form = (v) => String(v).toUpperCase().replace(/[\s_-]/g, '').replace(/^(MICRO|U|µ)ATX$/, 'MATX').replace(/^MINIITX$/, 'ITX');
const list = (v) => String(v).split(',').map((x) => x.trim().toUpperCase()).filter(Boolean);
const drive = (v) => {
  const s = String(v ?? '').toUpperCase().replace(/\s/g, '');
  return /^(M\.?2|NVME)/.test(s) ? 'M.2' : /^SATA/.test(s) ? 'SATA' : '';
};
const same = (a, b) => String(a).trim().toUpperCase() === String(b).trim().toUpperCase();

// parts: { categoria: specs }
function check(parts) {
  const results = [];
  const add = (rule, ok, good, bad, missing) => results.push({
    rule, status: ok === null ? 'nao_verificada' : ok ? 'compativel' : 'incompativel',
    message: ok === null ? `Faltam dados: ${missing}.` : ok ? good : bad
  });
  const { cpu, motherboard: mb, ram, gpu, psu, case: box, cooler } = parts;
  // Compara números; sem número válido dos dois lados, fica "não verificada".
  const limit = (rule, a, b, unit, good, bad, missing) => {
    const x = num(a, unit), y = num(b, unit);
    add(rule, x === undefined || y === undefined ? null : x <= y, good, bad(x, y), missing);
  };

  if (cpu && mb) add('Socket', has(cpu.socket, mb.socket) ? same(cpu.socket, mb.socket) : null,
    `Processador e placa-mãe usam ${mb.socket}.`, `Processador ${cpu.socket}, placa-mãe ${mb.socket}.`, 'socket');
  if (ram && mb) add('Memória', has(ram.memory_type, mb.memory_type) ? same(ram.memory_type, mb.memory_type) : null,
    `Memória e placa-mãe são ${mb.memory_type}.`, `Memória ${ram.memory_type}, placa-mãe ${mb.memory_type}.`, 'memory_type');
  if (mb && box) add('Formato', has(mb.form_factor, box.form_factors) ? list(box.form_factors).map(form).includes(form(mb.form_factor)) : null,
    `O gabinete aceita ${mb.form_factor}.`, `O gabinete não aceita ${mb.form_factor}.`, 'form_factor e form_factors');
  if (gpu && box) limit('Tamanho da placa de vídeo', gpu.length_mm, box.max_gpu_mm, 'mm',
    'A placa de vídeo cabe no gabinete.', (x, y) => `Placa de ${x} mm, limite de ${y} mm.`, 'length_mm e max_gpu_mm');
  // Regras opcionais: só aparecem quando algum dos lados informa o dado.
  const optional = (a, b) => has(a) || has(b);
  if (ram && mb && optional(ram.capacity_gb && mb.max_memory_gb, mb.max_memory_gb)) limit('Capacidade de memória', ram.capacity_gb, mb.max_memory_gb, 'gb',
    'A placa-mãe aceita essa capacidade de memória.', (x, y) => `Memória de ${x} GB, a placa-mãe aceita até ${y} GB.`, 'capacity_gb e max_memory_gb');
  if (ram && mb && optional(ram.modules && mb.memory_slots)) limit('Encaixes de memória', ram.modules, mb.memory_slots, '',
    'Há encaixes para todos os módulos de memória.', (x, y) => `${x} módulos para ${y} encaixes.`, 'modules e memory_slots');
  if (cpu && cooler && optional(cooler.max_tdp_w)) limit('Capacidade do cooler', cpu.tdp_w, cooler.max_tdp_w, 'w',
    'O cooler dá conta do TDP do processador.', (x, y) => `Processador de ${x} W, cooler indicado até ${y} W.`, 'tdp_w e max_tdp_w');
  if (cpu && gpu && psu && optional(gpu.tdp_w)) {
    const a = num(cpu.tdp_w, 'w'), b = num(gpu.tdp_w, 'w'), w = num(psu.watts, 'w');
    const draw = a === undefined || b === undefined ? undefined : a + b + 100;
    add('Consumo estimado', draw === undefined || w === undefined ? null : w >= draw,
      `Consumo estimado de ${draw} W (processador + placa de vídeo + 100 W para o resto); fonte de ${w} W.${w < draw * 1.2 ? ' A folga é menor que 20%.' : ''}`,
      `Consumo estimado de ${draw} W para uma fonte de ${w} W.`, 'tdp_w e watts');
  }
  if (gpu && psu) {
    limit('Potência da fonte', gpu.recommended_psu_w, psu.watts, 'w', 'A fonte atende a potência recomendada para a placa de vídeo.',
      (x, y) => `Fonte de ${y} W, recomendado ${x} W.`, 'watts e recommended_psu_w');
    const keys = ['pcie_8pin', 'pcie_16pin'];
    const known = keys.every((k) => num(gpu[k]) !== undefined && num(psu[k]) !== undefined);
    add('Conectores da fonte', known ? keys.every((k) => num(psu[k]) >= num(gpu[k])) : null,
      'A fonte tem os conectores que a placa de vídeo pede.',
      'A fonte não tem conectores suficientes para a placa de vídeo.', 'pcie_8pin e pcie_16pin');
  }
  if (cpu && cooler) add('Cooler e processador', has(cpu.socket, cooler.sockets) ? list(cooler.sockets).includes(String(cpu.socket).toUpperCase()) : null,
    `O cooler suporta ${cpu.socket}.`, `O cooler não lista o socket ${cpu.socket}.`, 'sockets');
  if (cooler && box) limit('Altura do cooler', cooler.height_mm, box.max_cooler_mm, 'mm', 'O cooler cabe no gabinete.',
    (x, y) => `Cooler de ${x} mm, limite de ${y} mm.`, 'height_mm e max_cooler_mm (radiadores não são verificados)');

  const drives = [parts.ssd, parts.storage].filter(Boolean);
  if (mb && drives.length) {
    const count = (kind) => drives.filter((d) => drive(d.interface) === kind).length;
    const known = drives.every((d) => drive(d.interface)) &&
      (!count('M.2') || num(mb.m2_slots) !== undefined) && (!count('SATA') || num(mb.sata_ports) !== undefined);
    add('Armazenamento', known ? count('M.2') <= (num(mb.m2_slots) ?? 0) && count('SATA') <= (num(mb.sata_ports) ?? 0) : null,
      'A placa-mãe tem encaixes para o armazenamento.', 'Faltam encaixes na placa-mãe.', 'interface, m2_slots e sata_ports');
  }
  const bases = [parts['base-dd'], parts['base-belt-gear']].filter(Boolean);
  if (bases.length > 1) add('Base do volante', false, '', 'Há duas bases selecionadas; escolha só uma.');
  if (parts.pedals && parts['pedals-loadcell']) add('Pedais', false, '', 'Há dois conjuntos de pedais selecionados; escolha só um.');
  const base = bases.length === 1 ? bases[0] : null, { wheel, cockpit } = parts;
  if (base && wheel) add('Encaixe do volante', has(base.quick_release, wheel.quick_release) ? same(base.quick_release, wheel.quick_release) : null,
    'Volante e base usam o mesmo encaixe.', 'Volante e base usam encaixes diferentes.', 'quick_release');
  if (base && cockpit) limit('Torque no cockpit', base.torque_nm, cockpit.max_torque_nm, 'nm', 'O cockpit suporta o torque da base.',
    (x, y) => `Base de ${x} Nm, cockpit suporta ${y} Nm.`, 'torque_nm e max_torque_nm');
  return results;
}

module.exports = { check };
