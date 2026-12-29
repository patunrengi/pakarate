import { getBadge } from '../components/ui.js';

export function renderTournamentsPage(state) {
  return `
    <div class="animate-fade-up" style="display:flex;flex-direction:column;gap:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <h1 style="font-size:1.5rem;font-weight:800;">Manajemen Pertandingan</h1>
          <p class="stat-sub">Kelola jadwal, biaya kelas, rekening pembayaran, dan status pertandingan.</p>
        </div>
        <button class="btn btn-primary" data-action="open-add-tournament"><i data-lucide="plus" style="width:15px;height:15px;"></i> Tambah Pertandingan</button>
      </div>
      <div class="bento-grid">
        ${state.tournaments.map(t => `
          <div class="bento-card col-span-4" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <span class="stat-sub" style="font-family:monospace;">${t.id}</span>
                ${getBadge(t.status)}
              </div>
              <h3 style="font-size:1.05rem;font-weight:800;line-height:1.3;">${t.name}</h3>
              <div class="stat-sub" style="margin-top:10px;display:flex;flex-direction:column;gap:4px;">
                <span>📅 ${t.startDate} s/d ${t.endDate}</span>
                <span>📍 ${t.location}</span>
                <span>⏳ Batas Daftar: ${t.deadline}</span>
              </div>
            </div>
            <div style="border-top:1px solid var(--border-soft);padding-top:10px;display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;">
              <strong>${t.kontingenCount} Kontingen • ${t.athleteCount} Atlet</strong>
              <span style="color:var(--primary);font-weight:700;">${t.thirdPlaceMode}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
