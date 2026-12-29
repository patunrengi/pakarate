export function renderSettingsPage(state) {
  return `
    <div class="card">
      <div class="card-title"><span>Pengaturan Sistem</span></div>
      <p class="stat-sub" style="margin-bottom:16px;">Konfigurasi tema aktif: <strong>${state.theme === 'dark' ? 'Mode Gelap' : 'Mode Terang'}</strong>.</p>
      <button class="btn btn-secondary" id="btn-toggle-theme-settings">Ganti Tema (Terang / Gelap)</button>
    </div>
  `;
}