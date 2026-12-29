import { createTable } from '../components/ui-builder.js';

export function renderStandingsPage(state) {
  return `
    <div class="animate-fade-up" style="display:flex;flex-direction:column;gap:20px;">
      <div>
        <h1 style="font-size:1.5rem;font-weight:800;">Klasemen Medali</h1>
        <p class="stat-sub">Urutan peringkat: Emas terbanyak → Perak → Perunggu.</p>
      </div>
      <div class="bento-grid">
        ${state.standings.slice(0, 3).map(s => `
          <div class="bento-card col-span-4 podium-${s.rank}">
            <div class="stat-label">Peringkat #${s.rank}</div>
            <div style="font-size:1.1rem;font-weight:800;margin-top:4px;">${s.kontingen}</div>
            <div style="display:flex;gap:14px;margin-top:12px;font-size:0.82rem;font-weight:700;">
              <span>🥇 ${s.gold}</span><span>🥈 ${s.silver}</span><span>🥉 ${s.bronze}</span>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="bento-card">
        ${createTable(
          ['#', 'Kontingen', 'Emas', 'Perak', 'Perunggu', 'Total'],
          state.standings.map(s => `
            <tr>
              <td><strong>${s.rank}</strong></td>
              <td><strong>${s.kontingen}</strong></td>
              <td><strong>${s.gold}</strong></td>
              <td>${s.silver}</td>
              <td>${s.bronze}</td>
              <td><strong>${s.gold + s.silver + s.bronze}</strong></td>
            </tr>
          `).join('')
        )}
      </div>
    </div>
  `;
}
