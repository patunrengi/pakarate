import { formatRp } from '../components/helpers.js';
import { getBadge } from '../components/ui.js';

export function renderKataTeamPage(state) {
  return `
    <div class="animate-fade-up" style="display:flex;flex-direction:column;gap:20px;">
      <div>
        <h1 style="font-size:1.5rem;font-weight:800;">Tim Kata Beregu</h1>
        <p class="stat-sub">Khusus kelas Open. Tepat 3 atlet dengan gender & kontingen yang sama (di luar kuota 4 kelas perorangan).</p>
      </div>
      <div class="bento-grid">
        ${state.kataTeams.map(t => `
          <div class="bento-card col-span-4" style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="stat-sub" style="font-family:monospace;">${t.id}</span>
              ${getBadge(t.status)}
            </div>
            <div>
              <h3 style="font-size:1.05rem;font-weight:800;">${t.name}</h3>
              <div class="stat-sub">${t.className} • ${t.gender}</div>
              <div style="font-size:0.78rem;font-weight:700;color:var(--primary);margin-top:4px;">${t.kontingen}</div>
            </div>
            <div style="border-top:1px solid var(--border-soft);padding-top:10px;display:flex;flex-direction:column;gap:8px;">
              ${t.members.map(m => `
                <div style="display:flex;align-items:center;gap:8px;font-size:0.8rem;">
                  <div class="avatar">${m.split(' ').map(x => x[0]).slice(0, 2).join('')}</div>
                  <span>${m}</span>
                </div>
              `).join('')}
            </div>
            <div style="border-top:1px solid var(--border-soft);padding-top:10px;display:flex;justify-content:space-between;font-size:0.8rem;">
              <span class="stat-sub">Tarif Tim</span><strong>${formatRp(t.fee)}</strong>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
