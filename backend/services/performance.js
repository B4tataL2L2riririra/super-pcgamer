// Só usa dados cadastrados: specs.score (0 a 100) e specs como "fps_Jogo_1080p" na placa de vídeo.
const { num } = require('../utils/validate');
const score = (v) => { const n = num(v); return n > 0 && n <= 100 ? n : 0; };
function performance(cpu, gpu) {
  const a = score(cpu?.score), b = score(gpu?.score);
  const lines = [];
  if (a > 0 && b > 0) {
    lines.push(`Pontuação estimada: ${Math.round(a * 0.4 + b * 0.6)}/100 (40% processador, 60% placa de vídeo).`);
    lines.push(Math.abs(a - b) > 25
      ? `Possível gargalo: ${a < b ? 'processador' : 'placa de vídeo'} bem abaixo do outro componente.`
      : 'Processador e placa de vídeo com notas próximas.');
  } else lines.push('Sem pontuação: cadastre "score" (0 a 100) no processador e na placa de vídeo.');
  const fps = Object.entries(gpu ?? {}).filter(([k]) => k.startsWith('fps_'));
  for (const [key, value] of fps) lines.push(`FPS de referência, ${key.slice(4).replace(/_/g, ' ')}: ${value} (dado cadastrado, não é garantia).`);
  if (!fps.length) lines.push('Sem dados de FPS para a placa de vídeo escolhida.');
  return lines;
}

module.exports = { performance };
