import { maskNik, calcAge } from '../components/helpers.js';
import { badgeStatus } from '../components/ui.js';
import { createTable } from '../components/ui-builder.js';

export function renderAthletesPage(state) {
  const t = state.tournaments[0];
  const role = state.currentUser.role;
  const list = role === 'user'
    ? state.athletes.filter(a => a.kontingenId === state.currentUser.kontingenId)
    : state.athletes;

  return `
    <div class="card">
      <div class="card-title">
        <span>${state.activeRoute === 'user-register' ? 'Pendaftaran Atlet Baru' : 'Data Atlet'}</span>
        <button class="btn btn-primary btn-sm" id="btn-add-athlete">+ Tambah Atlet</button>
      </div>
      ${createTable(
        ['Atlet', 'NIK (Masked)', 'Usia / BB', 'Kelas Terpilih', 'Dokumen'],
        list.map(a => `
          <tr>
            <td>
              <div style="display:flex;align-items:center;gap:10px;">
                <div class="avatar">${a.name.slice(0, 2).toUpperCase()}</div>
                <div><strong>${a.name}</strong><div class="stat-sub">${a.gender}</div></div>
              </div>
            </td>
            <td>${maskNik(a.nik)}</td>
            <td>${calcAge(a.dob, t.startDate)} th / ${a.weight} kg</td>
            <td>${a.classes.length} / 4 kuota</td>
            <td>${badgeStatus(a.docStatus)}</td>
          </tr>
        `).join('')
      )}
    </div>
  `;
}