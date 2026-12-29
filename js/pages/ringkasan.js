import { formatRupiah } from '../components/helpers.js';
import { createStatCard, createTable } from '../components/ui-builder.js';
import { renderBarChart } from '../components/charts.js';

export function renderRingkasanPage(state) {
  const role = state.currentUser.role;
  const t = state.tournaments[0];
  const validDocs = state.athletes.filter(a => a.docStatus === 'Valid').length;
  const pendingDocs = state.athletes.filter(a => a.docStatus === 'Menunggu').length;
  const paidKontingen = state.kontingen.filter(k => k.paymentStatus === 'Lunas').length;
  const totalRevenue = paidKontingen * t.feeKontingen + state.athletes.length * t.feeOpen;

  return `
    <div class="bento-grid">
      ${createStatCard({ label: 'Total Kontingen', value: state.kontingen.length, sub: `${paidKontingen} Lunas`, span: 3 })}
      ${createStatCard({ label: 'Total Atlet', value: state.athletes.length, sub: `${validDocs} Dokumen Valid`, span: 3 })}
      ${createStatCard({ label: 'Total Kelas / Tim', value: `${state.classes.length} / ${state.kataTeams.length}`, sub: 'Open, Festival & Beregu', span: 3 })}
      ${createStatCard({ label: 'Total Pendapatan', value: formatRupiah(totalRevenue), sub: 'Estimasi terkumpul', span: 3 })}

      <div class="card col-span-8">
        <div class="card-title"><span>Aktivitas Terbaru</span><span class="badge badge-info">${role.toUpperCase()}</span></div>
        ${createTable(
          ['Aktivitas', 'Aktor', 'Waktu'],
          state.auditLogs.map(l => `<tr><td>${l.action}</td><td>${l.actor}</td><td class="stat-sub">${l.time}</td></tr>`).join('')
        )}
      </div>

      <div class="card col-span-4">
        <div class="card-title"><span>Ringkasan Verifikasi</span></div>
        ${renderBarChart([
          { label: 'Dokumen Valid', value: validDocs, color: 'var(--success)' },
          { label: 'Menunggu Verifikasi', value: pendingDocs, color: 'var(--warning)' },
          { label: 'Kontingen Lunas', value: paidKontingen, color: 'var(--info)' }
        ])}
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:16px;">
          ${role === 'superadmin' ? `<button class="btn btn-primary btn-sm" data-nav="bracket">Generate Bagan</button>` : ''}
          <button class="btn btn-secondary btn-sm" data-nav="${role === 'user' ? 'user-payment' : 'verify-pay'}">Cek Pembayaran</button>
        </div>
      </div>
    </div>
  `;
}