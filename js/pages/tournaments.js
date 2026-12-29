import { formatRupiah } from '../components/helpers.js';
import { badgeStatus } from '../components/ui.js';
import { createTable } from '../components/ui-builder.js';

export function renderTournamentsPage(state) {
  return `
    <div class="card">
      <div class="card-title">
        <span>Manajemen Pertandingan</span>
        <button class="btn btn-primary btn-sm" id="btn-add-tournament">+ Tambah Pertandingan</button>
      </div>
      ${createTable(
        ['Pertandingan', 'Jadwal', 'Lokasi', 'Biaya Open / Festival', 'Kontak Panitia', 'Status'],
        state.tournaments.map(tr => `
          <tr>
            <td><strong>${tr.name}</strong><div class="stat-sub">Batas Daftar: ${tr.regDeadline}</div></td>
            <td>${tr.startDate} s.d. ${tr.endDate}</td>
            <td>${tr.location}</td>
            <td>${formatRupiah(tr.feeOpen)} / ${formatRupiah(tr.feeFestival)}</td>
            <td>${tr.contactName}<div class="stat-sub">${tr.whatsapp}</div></td>
            <td>${badgeStatus(tr.status)}</td>
          </tr>
        `).join('')
      )}
    </div>
  `;
}