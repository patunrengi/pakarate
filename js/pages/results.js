export function renderResultsPage(state) {
  return `
    <div class="animate-fade-up" style="display:flex;flex-direction:column;gap:20px;">
      <div>
        <h1 style="font-size:1.5rem;font-weight:800;">Hasil Pertandingan</h1>
        <p class="stat-sub">Hanya Super Admin yang dapat menginput hasil pertandingan.</p>
      </div>
      <div class="bento-card">
        <div class="card-title"><span>Input Hasil Cepat</span></div>
        <form id="form-add-result" class="form-grid">
          <select id="res-class" class="neo-input">
            ${state.classes.map(c => `<option value="${c.name}">${c.name}</option>`).join('')}
          </select>
          <input required id="res-gold" class="neo-input" placeholder="Juara 1 (Emas)" />
          <input required id="res-silver" class="neo-input" placeholder="Juara 2 (Perak)" />
          <button type="submit" class="btn btn-primary">Simpan Hasil</button>
        </form>
      </div>
      <div class="bento-card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="card-title" style="margin-bottom:4px;"><span>Riwayat Hasil</span></div>
        ${state.resultsHistory.map(r => `
          <div style="padding:14px;border-radius:12px;background:var(--bg-input);border:1px solid var(--border-soft);font-size:0.82rem;display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;"><strong>${r.className}</strong><span class="stat-sub">${r.time}</span></div>
            <div style="color:var(--warning);">🥇 ${r.gold}</div>
            <div>🥈 ${r.silver}</div>
            <div class="stat-sub">🥉 ${r.bronze || 'Juara 3 Bersama'}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
