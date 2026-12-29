import { formatRp } from '../components/helpers.js';
import { getBadge } from '../components/ui.js';
import { createStatCard } from '../components/ui-builder.js';
import { renderProgressCard } from '../components/charts.js';

export function renderRingkasanPage(state) {
  const validDocs = state.athletes.filter(a => a.status === 'Valid').length;
  const pendingDocs = state.athletes.filter(a => a.status === 'Menunggu').length;
  const rejectedDocs = state.athletes.filter(a => a.status === 'Ditolak').length;
  const paidKontingen = state.kontingens.filter(k => k.paymentStatus === 'Lunas').length;

  if (state.role === 'admin') {
    return `
      <div class="animate-fade-up" style="display:flex;flex-direction:column;gap:20px;">
        <div>
          <h1 style="font-size:1.5rem;font-weight:800;">Ringkasan Admin Verifikator</h1>
          <p class="stat-sub">Fokus tugas: verifikasi dokumen atlet & validasi bukti pembayaran kontingen.</p>
        </div>
        <div class="bento-grid">
          ${createStatCard({ label: 'Dokumen Menunggu', value: pendingDocs, sub: 'Perlu segera ditinjau', icon: 'file-clock', span: 3 })}
          ${createStatCard({ label: 'Pembayaran Menunggu', value: state.kontingens.filter(k => k.paymentStatus === 'Menunggu Verifikasi').length, sub: 'Cek bukti transfer', icon: 'wallet', span: 3 })}
          ${createStatCard({ label: 'Dokumen Valid', value: validDocs, sub: 'Siap masuk bagan', icon: 'check-circle', span: 3 })}
          ${createStatCard({ label: 'Total Kontingen', value: state.kontingens.length, sub: 'Terdaftar aktif', icon: 'shield', span: 3 })}
          <div class="bento-card col-span-12">
            <div class="card-title"><span>Riwayat Verifikasi Terbaru</span><button class="btn btn-secondary btn-sm" data-nav="logs">Lihat Semua</button></div>
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${state.logs.map(l => `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:12px;background:var(--bg-input);border:1px solid var(--border-soft);">
                  <div><div style="font-weight:600;font-size:0.86rem;">${l.action} — ${l.target}</div><div class="stat-sub">Oleh ${l.admin} • ${l.time}</div></div>
                  ${getBadge(l.status)}
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (state.role === 'kontingen') {
    const myK = state.kontingens.find(k => k.id === state.activeKontingenId) || state.kontingens[0];
    const myAthletes = state.athletes.filter(a => a.kontingenId === myK.id);
    return `
      <div class="animate-fade-up" style="display:flex;flex-direction:column;gap:20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <h1 style="font-size:1.5rem;font-weight:800;">Halo, ${myK.name}</h1>
            <p class="stat-sub">Kelola atlet, tim Kata Beregu, dan status pembayaran kontingen Anda.</p>
          </div>
          <button class="btn btn-primary" data-nav="register-athlete"><i data-lucide="user-plus" style="width:16px;height:16px;"></i> Daftar Atlet Baru</button>
        </div>
        <div class="bento-grid">
          ${createStatCard({ label: 'Total Atlet', value: myAthletes.length, sub: `${myAthletes.filter(a => a.status === 'Valid').length} Valid`, icon: 'users', span: 3 })}
          ${createStatCard({ label: 'Tim Kata Beregu', value: state.kataTeams.filter(t => t.kontingen === myK.name).length, sub: 'Khusus kelas Open', icon: 'users-round', span: 3 })}
          ${createStatCard({ label: 'Total Tagihan', value: formatRp(myK.totalFee), sub: myK.paymentStatus, icon: 'credit-card', span: 3, accent: true })}
          ${createStatCard({ label: 'Batas Akhir Revisi', value: '20 Des 2026', sub: 'Pastikan data final', icon: 'clock', span: 3 })}
        </div>
      </div>
    `;
  }

  const totalRevenue = state.kontingens.filter(k => k.paymentStatus === 'Lunas').reduce((s, k) => s + k.totalFee, 0);
  const docPct = state.athletes.length ? Math.round((validDocs / state.athletes.length) * 100) : 0;
  const payPct = state.kontingens.length ? Math.round((paidKontingen / state.kontingens.length) * 100) : 0;

  return `
    <div class="animate-fade-up" style="display:flex;flex-direction:column;gap:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <h1 style="font-size:1.5rem;font-weight:800;">Ringkasan Super Admin</h1>
          <p class="stat-sub">${state.tournaments[0].name} • Pantauan real-time seluruh modul.</p>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-secondary" data-nav="bracket"><i data-lucide="git-fork" style="width:15px;height:15px;"></i> Bagan Otomatis</button>
          <button class="btn btn-primary" data-action="open-add-tournament"><i data-lucide="plus" style="width:15px;height:15px;"></i> Pertandingan</button>
        </div>
      </div>

      <div class="bento-grid">
        ${createStatCard({ label: 'Total Kontingen', value: state.kontingens.length, sub: `${paidKontingen} lunas`, icon: 'shield', span: 3 })}
        ${createStatCard({ label: 'Total Atlet', value: state.athletes.length, sub: `${validDocs} Valid • ${pendingDocs} Menunggu`, icon: 'users', span: 3 })}
        ${createStatCard({ label: 'Kelas / Tim Beregu', value: `${state.classes.length} / ${state.kataTeams.length}`, sub: 'Open & Festival', icon: 'layers', span: 3 })}
        ${createStatCard({ label: 'Total Pendapatan', value: formatRp(totalRevenue), sub: 'Lunas terverifikasi', icon: 'trending-up', span: 3, accent: true })}

        <div class="bento-card col-span-7" style="display:flex;flex-direction:column;gap:14px;">
          <div class="card-title" style="margin-bottom:0;"><span>Ringkasan Verifikasi & Pembayaran</span><span class="badge badge-neutral">Otomatis</span></div>
          <div class="form-grid">
            ${renderProgressCard({ label: 'Verifikasi Dokumen', pct: docPct, color: 'linear-gradient(90deg, var(--primary), var(--success))', footerItems: [`Valid: ${validDocs}`, `Menunggu: ${pendingDocs}`, `Ditolak: ${rejectedDocs}`] })}
            ${renderProgressCard({ label: 'Pembayaran Kontingen', pct: payPct, color: 'var(--success)', footerItems: [`Lunas: ${paidKontingen}`, `Total: ${state.kontingens.length}`] })}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:4px;">
            <button class="btn btn-secondary btn-sm" data-nav="verify-docs">Cek Dokumen</button>
            <button class="btn btn-secondary btn-sm" data-nav="verify-pay">Cek Pembayaran</button>
            <button class="btn btn-secondary btn-sm" data-nav="results">Input Hasil</button>
            <button class="btn btn-secondary btn-sm" data-nav="admins">Kelola Admin</button>
          </div>
        </div>

        <div class="bento-card col-span-5">
          <div class="card-title"><span>Aktivitas Terbaru</span><button class="btn btn-secondary btn-sm" data-nav="verify-docs">Detail</button></div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${state.logs.slice(0, 4).map(l => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;background:var(--bg-input);border:1px solid var(--border-soft);">
                <div style="min-width:0;"><div style="font-size:0.82rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${l.action}</div><div class="stat-sub">${l.target}</div></div>
                ${getBadge(l.status)}
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}
