// Preferências no localStorage. Falhas (modo privado, cota) não quebram o app.
const storage = {
  get(key, fallback) {
    try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch { /* segue sem salvar */ }
  }
};
