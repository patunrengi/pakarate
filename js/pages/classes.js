import { getBadge } from '../components/ui.js';
import { createTable } from '../components/ui-builder.js';

export function renderClassesPage(state) {
  return `
    <div class="animate-fade-up" style="display:flex;flex-direction:column;gap:20px;">
      <div>
        <h1 style="font-size:1.5rem;font-weight:800;">Kelas Pertandingan</h1>
        <p class="stat-sub">Kata Beregu hanya tersedia untuk Open. Kumite wajib memiliki batas berat badan.</p>
      </div>
      <div class="bento-card">
        ${createTable(
          ['Nama Kelas', 'Tipe', 'Jenis', 'Usia', 'Berat Badan', 'Gender'],
          state.classes.map(c => `
            <tr>
              <td><strong>${c.name}</strong><div class="stat-sub">${c.note}</div></td>
              <td>${getBadge(c.type)}</td>
              <td>${c.category}</td>
              <td>${c.minAge}–${c.maxAge} th</td>
              <td>${c.maxWeight ? `${c.minWeight}–${c.maxWeight} kg` : '—'}</td>
              <td>${c.gender}</td>
            </tr>
          `).join('')
        )}
      </div>
    </div>
  `;
}
