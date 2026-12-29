import { getBadge } from '../components/ui.js';

export function renderSettingsPage(state) {
  return `
    <div class="animate-fade-up" style="max-width:720px;display:flex;flex-direction:column;gap:20px;">
      <h1 style="font-size:1.5rem;font-weight:800;">Pengaturan Sistem</h1>
      <div class="bento-card" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border-soft);padding-bottom:12px;">
          <div><strong>Tema Tampilan</strong><div class="stat-sub">Saat ini aktif: ${state.theme === 'dark' ? 'Mode Gelap' : 'Mode Terang'}</div></div>
          <button class="btn btn-secondary btn-sm" data-action="toggle-theme">Ganti Tema</button>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border-soft);padding-bottom:12px;">
          <div><strong>Mode Autentikasi</strong><div class="stat-sub">Pengelolaan password menggunakan Supabase Auth (tanpa SHA256 manual).</div></div>
          ${getBadge('Aktif')}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div><strong>Batas Upload Dokumen</strong><div class="stat-sub">Format PDF, JPG, PNG maksimal 5 MB.</div></div>
          <span class="badge badge-neutral">5 MB</span>
        </div>
      </div>
    </div>
  `;
}
