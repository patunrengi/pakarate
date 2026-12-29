import { createTable } from '../components/ui-builder.js';

export function renderClassesPage(state) {
  return `
    <div class="card">
      <div class="card-title"><span>Kelas Pertandingan (Open & Festival)</span></div>
      ${createTable(
        ['Nama Kelas', 'Tipe', 'Jenis', 'Gender', 'Usia', 'Berat Badan'],
        state.classes.map(c => `
          <tr>
            <td><strong>${c.name}</strong><div class="stat-sub">${c.note || '-'}</div></td>
            <td><span class="badge ${c.type === 'Open' ? 'badge-info' : 'badge-neutral'}">${c.type}</span></td>
            <td>${c.kind}</td>
            <td>${c.gender}</td>
            <td>${c.minAge}–${c.maxAge} th</td>
            <td>${c.kind === 'Kumite Perorangan' ? `${c.minWeight}–${c.maxWeight} kg` : 'Tidak dibatasi'}</td>
          </tr>
        `).join('')
      )}
    </div>
  `;
}