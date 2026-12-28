/* Archivio sul dispositivo: espone le stesse funzioni che la pagina usa su Claude, ma salva in localStorage. */
{
  const CHIAVE = 'palestra-dati', dati = JSON.parse(localStorage.getItem(CHIAVE) ?? '{}');
  const salva = () => localStorage.setItem(CHIAVE, JSON.stringify(dati));
  const db = { collection: () => ({
    doc: id => ({ set: async v => { dati[id] = v; salva(); }, delete: async () => { delete dati[id]; salva(); } }),
    onSnapshot: f => f({ empty: !Object.keys(dati).length, metadata: { fromCache: false }, docs: Object.entries(dati).map(([id, d]) => ({ id, data: () => d })) })
  }) };
  const downloads = { async save({ filename, data }) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = filename; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  } };
  window.claude = { use: async n => ({ db, downloads, user: { id: async () => 'locale' } })[n] ?? null };
  navigator.storage?.persist?.();
  navigator.serviceWorker?.register('sw.js');
}
