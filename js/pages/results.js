import { createTable } from '../components/ui-builder.js';

export function renderResultsPage(state) {
  return `
    <div class="card">
      <div class="card-title"><span>Hasil Pertandingan (Super Admin)</span></div>
      ${createTable(
        ['Kelas', 'Emas', 'Perak', 'Perunggu', 'Tanggal'],
        state.results.map(r => {
          const c = state.classes.find(x => x.id === r.classId);
          const g = state.kontingen.find(x => x.id === r.gold);
          const s = state.kontingen.find(x => x.id === r.silver);
          return `
            <tr>
              <td><strong>${c?.name || r.classId}</strong></td>
              <td>${g?.name || '-'}</td>
              <td>${s?.name || '-'}</td>
              <td>${r.bronze1 ? 'Terisi' : '-'}</td>
              <td>${r.date}</td>
            </tr>
          `;
        }).join('')
      )}
    </div>
  `;
}