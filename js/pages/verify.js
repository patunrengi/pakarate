import { maskNIK, formatRp } from '../components/helpers.js';
import { getBadge } from '../components/ui.js';
import { createTable } from '../components/ui-builder.js';

export function renderVerifyDocsPage(state) {
  return `
    <div class="animate-fade-up" style="display:flex;flex-direction:column;gap:20px;">
      <div>
        <h1 style="font-size:1.5rem;font-weight:800;">Verifikasi Dokumen Atlet</h1>
        <p class="stat-sub">Periksa keabsahan Akte Kelahiran, KTP, atau KK atlet sebelum masuk bagan pertandingan.</p>
      </div>
      <div class="bento-card">
        ${createTable(
          ['Atlet', 'NIK (Masked)', 'Kontingen', 'Dokumen', 'Status', 'Aksi'],
          state.athletes.map(a => `
            <tr>
              <td><strong>${a.name}</strong><div class="stat-sub">Lahir: ${a.dob}</div></td>
              <td style="font-family:monospace;font-size:0.78rem;">${maskNIK(a.nik)}</td>
              <td>${a.kontingen}</td>
              <td><button class="btn btn-secondary btn-sm" data-action="preview-doc" data-id="${a.id}">${a.docName}</button></td>
              <td>${getBadge(a.status)}</td>
              <td><button class="btn btn-primary btn-sm" data-action="preview-doc" data-id="${a.id}">Tinjau</button></td>
            </tr>
          `).join('')
        )}
      </div>
    </div>
  `;
}

export function renderPaymentPage(state) {
  if (state.role === 'kontingen') {
    const k = state.kontingens.find(x => x.id === state.activeKontingenId) || state.kontingens[0];
    const t = state.tournaments[0];
    return `
      <div class="animate-fade-up" style="max-width:720px;display:flex;flex-direction:column;gap:20px;">
        <div>
          <h1 style="font-size:1.5rem;font-weight:800;">Pembayaran Kontingen</h1>
          <p class="stat-sub">Rincian tagihan resmi dan unggah bukti transfer (PDF/JPG/PNG maks 5 MB).</p>
        </div>
        <div class="bento-card" style="display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div><div class="stat-sub">Nama Kontingen</div><div style="font-size:1.1rem;font-weight:800;">${k.name}</div></div>
            ${getBadge(k.paymentStatus)}
          </div>
          <div style="border-top:1px solid var(--border-soft);border-bottom:1px solid var(--border-soft);padding:10px 0;font-size:0.86rem;display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;justify-content:space-between;"><span class="stat-sub">Biaya Pendaftaran Kontingen</span><span>${formatRp(t.fees.kontingen)}</span></div>
            <div style="display:flex;justify-content:space-between;"><span class="stat-sub">Biaya Kelas Open & Festival</span><span>${formatRp(k.totalFee - t.fees.kontingen - t.fees.kataTeam)}</span></div>
            <div style="display:flex;justify-content:space-between;"><span class="stat-sub">Tim Kata Beregu</span><span>${formatRp(t.fees.kataTeam)}</span></div>
            <div style="display:flex;justify-content:space-between;font-size:1rem;font-weight:800;padding-top:6px;"><span>Total Tagihan</span><span style="color:var(--primary);">${formatRp(k.totalFee)}</span></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:12px;background:var(--bg-input);border:1px solid var(--border-soft);">
            <div><div class="stat-sub">Rekening Tujuan</div><strong>${t.bank.name} • ${t.bank.acc}</strong><div class="stat-sub">a.n. ${t.bank.holder}</div></div>
            <button class="btn btn-secondary btn-sm" data-copy="${t.bank.acc}">Salin</button>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="animate-fade-up" style="display:flex;flex-direction:column;gap:20px;">
      <div>
        <h1 style="font-size:1.5rem;font-weight:800;">Verifikasi Pembayaran</h1>
        <p class="stat-sub">Hanya kontingen berstatus Lunas & atlet Valid yang dapat masuk bagan pertandingan.</p>
      </div>
      <div class="bento-card">
        ${createTable(
          ['Kontingen', 'Total Tagihan', 'Bukti Transfer', 'Status', 'Aksi'],
          state.kontingens.map(k => `
            <tr>
              <td><strong>${k.name}</strong></td>
              <td><strong>${formatRp(k.totalFee)}</strong></td>
              <td>${k.proofName || '—'}</td>
              <td>${getBadge(k.paymentStatus)}</td>
              <td style="display:flex;gap:6px;">
                <button class="btn btn-success btn-sm" data-pay-action="Lunas" data-id="${k.id}">Lunas</button>
                <button class="btn btn-danger btn-sm" data-pay-action="Ditolak" data-id="${k.id}">Tolak</button>
              </td>
            </tr>
          `).join('')
        )}
      </div>
    </div>
  `;
}

export function renderLogsPage(state) {
  return `
    <div class="animate-fade-up" style="display:flex;flex-direction:column;gap:20px;">
      <h1 style="font-size:1.5rem;font-weight:800;">Riwayat Verifikasi</h1>
      <div class="bento-card" style="display:flex;flex-direction:column;gap:10px;">
        ${state.logs.map(l => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:12px;background:var(--bg-input);border:1px solid var(--border-soft);">
            <div><div style="font-weight:600;font-size:0.86rem;">${l.action}</div><div class="stat-sub">${l.target} • ${l.admin} (${l.time})</div></div>
            ${getBadge(l.status)}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
