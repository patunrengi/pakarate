import { maskNik } from '../components/helpers.js';
import { badgeStatus } from '../components/ui.js';
import { createTable } from '../components/ui-builder.js';

export function renderVerifyDocPage(state) {
  return `
    <div class="card">
      <div class="card-title"><span>Verifikasi Dokumen Atlet</span></div>
      ${createTable(
        ['Atlet', 'NIK (Masked)', 'Dokumen', 'Status', 'Aksi'],
        state.athletes.map(a => `
          <tr>
            <td><strong>${a.name}</strong><div class="stat-sub">${a.dob}</div></td>
            <td>${maskNik(a.nik)}</td>
            <td>${a.docName}</td>
            <td>${badgeStatus(a.docStatus)}</td>
            <td>
              <button class="btn btn-success btn-sm" data-doc-action="Valid" data-id="${a.id}">Valid</button>
              <button class="btn btn-danger btn-sm" data-doc-action="Ditolak" data-id="${a.id}">Tolak</button>
            </td>
          </tr>
        `).join('')
      )}
    </div>
  `;
}

export function renderVerifyPayPage(state) {
  const t = state.tournaments[0];
  const role = state.currentUser.role;
  const list = role === 'user'
    ? state.kontingen.filter(k => k.id === state.currentUser.kontingenId)
    : state.kontingen;

  return `
    <div class="card">
      <div class="card-title"><span>${role === 'user' ? 'Pembayaran Kontingen' : 'Verifikasi Pembayaran'}</span></div>
      ${createTable(
        ['Kontingen', 'Rekening Tujuan', 'Bukti Transfer', 'Status', ...(role !== 'user' ? ['Aksi'] : [])],
        list.map(k => `
          <tr>
            <td><strong>${k.name}</strong></td>
            <td>${t.bankName} — ${t.accountNumber}</td>
            <td>${k.proofName || '-'}</td>
            <td>${badgeStatus(k.paymentStatus)}</td>
            ${role !== 'user' ? `<td>
              <button class="btn btn-success btn-sm" data-pay-action="Lunas" data-id="${k.id}">Lunas</button>
              <button class="btn btn-danger btn-sm" data-pay-action="Ditolak" data-id="${k.id}">Tolak</button>
            </td>` : ''}
          </tr>
        `).join('')
      )}
    </div>
  `;
}