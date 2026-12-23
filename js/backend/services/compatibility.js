PCSim.define('services/compatibility', (module, exports, require) => {
// Regras explícitas. Sem dado suficiente, o resultado é "nao_verificada".
const has = (...v) => v.every((x) => x !== undefined && x !== '');
const list = (v) => String(v).toUpperCase().split(',').map((x) => x.trim());
const same = (a, b) => String(a).trim().toUpperCase() === String(b).trim().toUpperCase();

// parts: { categoria: specs }
function check(parts) {
  const results = [];
  const add = (rule, ok, good, bad, missing) => results.push({
    rule, status: ok === null ? 'nao_verificada' : ok ? 'compativel' : 'incompativel',
    message: ok === null ? `Faltam dados: ${missing}.` : ok ? good : bad
  });
  const { cpu, motherboard: mb, ram, gpu, psu, case: box, cooler } = parts;

  if (cpu && mb) add('Socket', has(cpu.socket, mb.socket) ? same(cpu.socket, mb.socket) : null,
    `Processador e placa-mãe usam ${mb.socket}.`, `Processador ${cpu.socket}, placa-mãe ${mb.socket}.`, 'socket');
  if (ram && mb) add('Memória', has(ram.memory_type, mb.memory_type) ? same(ram.memory_type, mb.memory_type) : null,
    `Memória e placa-mãe são ${mb.memory_type}.`, `Memória ${ram.memory_type}, placa-mãe ${mb.memory_type}.`, 'memory_type');
  if (mb && box) add('Formato', has(mb.form_factor, box.form_factors) ? list(box.form_factors).includes(String(mb.form_factor).toUpperCase()) : null,
    `O gabinete aceita ${mb.form_factor}.`, `O gabinete não aceita ${mb.form_factor}.`, 'form_factor e form_factors');
  if (gpu && box) add('Tamanho da placa de vídeo', has(gpu.length_mm, box.max_gpu_mm) ? Number(gpu.length_mm) <= Number(box.max_gpu_mm) : null,
    'A placa de vídeo cabe no gabinete.', `Placa de ${gpu.length_mm} mm, limite de ${box.max_gpu_mm} mm.`, 'length_mm e max_gpu_mm');
  if (gpu && psu) {
    add('Potência da fonte', has(psu.watts, gpu.recommended_psu_w) ? Number(psu.watts) >= Number(gpu.recommended_psu_w) : null,
      'A fonte atende a potência recomendada para a placa de vídeo.',
      `Fonte de ${psu.watts} W, recomendado ${gpu.recommended_psu_w} W.`, 'watts e recommended_psu_w');
    const keys = ['pcie_8pin', 'pcie_16pin'];
    const known = keys.every((k) => has(gpu[k], psu[k]));
    add('Conectores da fonte', known ? keys.every((k) => Number(psu[k]) >= Number(gpu[k])) : null,
      'A fonte tem os conectores que a placa de vídeo pede.',
      'A fonte não tem conectores suficientes para a placa de vídeo.', 'pcie_8pin e pcie_16pin');
  }
  if (cpu && cooler) add('Cooler e processador', has(cpu.socket, cooler.sockets) ? list(cooler.sockets).includes(String(cpu.socket).toUpperCase()) : null,
    `O cooler suporta ${cpu.socket}.`, `O cooler não lista o socket ${cpu.socket}.`, 'sockets');
  if (cooler && box) add('Altura do cooler', has(cooler.height_mm, box.max_cooler_mm) ? Number(cooler.height_mm) <= Number(box.max_cooler_mm) : null,
    'O cooler cabe no gabinete.', `Cooler de ${cooler.height_mm} mm, limite de ${box.max_cooler_mm} mm.`, 'height_mm e max_cooler_mm (radiadores não são verificados)');

  const drives = [parts.ssd, parts.storage].filter(Boolean);
  if (mb && drives.length) {
    const count = (kind) => drives.filter((d) => same(d.interface ?? '', kind)).length;
    const known = drives.every((d) => ['M.2', 'SATA'].includes(String(d.interface).toUpperCase())) &&
      (!count('M.2') || has(mb.m2_slots)) && (!count('SATA') || has(mb.sata_ports));
    add('Armazenamento', known ? count('M.2') <= Number(mb.m2_slots ?? 0) && count('SATA') <= Number(mb.sata_ports ?? 0) : null,
      'A placa-mãe tem encaixes para o armazenamento.', 'Faltam encaixes na placa-mãe.', 'interface, m2_slots e sata_ports');
  }
  const bases = [parts['base-dd'], parts['base-belt-gear']].filter(Boolean);
  if (bases.length > 1) add('Base do volante', false, '', 'Há duas bases selecionadas; escolha só uma.');
  if (parts.pedals && parts['pedals-loadcell']) add('Pedais', false, '', 'Há dois conjuntos de pedais selecionados; escolha só um.');
  const base = bases.length === 1 ? bases[0] : null, { wheel, cockpit } = parts;
  if (base && wheel) add('Encaixe do volante', has(base.quick_release, wheel.quick_release) ? same(base.quick_release, wheel.quick_release) : null,
    'Volante e base usam o mesmo encaixe.', 'Volante e base usam encaixes diferentes.', 'quick_release');
  if (base && cockpit) add('Torque no cockpit', has(base.torque_nm, cockpit.max_torque_nm) ? Number(base.torque_nm) <= Number(cockpit.max_torque_nm) : null,
    'O cockpit suporta o torque da base.', `Base de ${base.torque_nm} Nm, cockpit suporta ${cockpit.max_torque_nm} Nm.`, 'torque_nm e max_torque_nm');
  return results;
}

module.exports = { check };
});
