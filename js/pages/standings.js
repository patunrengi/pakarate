import { computeStandings } from '../components/helpers.js';
import { createTable } from '../components/ui-builder.js';

export function renderStandingsPage(state) {
  const standings = computeStandings(state);
  return `
    <div class="card">
      <div class="card-title"><span>Klasemen Medali</span><span class="badge badge-neutral">Live Update</span></div>
      ${createTable(
        ['Peringkat', 'Kontingen', 'Emas', 'Perak', 'Perunggu', 'Total'],
        standings.map((s, i) => `
          <tr class="${i < 3 ? `podium-${i + 1}` : ''}">
            <td>#${i + 1}</td>
            <td><strong>${s.name}</strong><div class="stat-sub">${s.city}</div></td>
            <td>${s.gold}</td>
            <td>${s.silver}</td>
            <td>${s.bronze}</td>
            <td><strong>${s.total}</strong></td>
          </tr>
        `).join('')
      )}
    </div>
  `;
}