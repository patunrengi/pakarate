import { initialState } from './data/dummy.js';
import { MENUS, getRoleLabel } from './auth.js';
import { resolveRoute } from './router.js';
import { copyText, generateSecurePassword, filterEligibleClasses } from './components/helpers.js';
import { showToast, openModal, closeModal, getBadge } from './components/ui.js';

import { renderRingkasanPage } from './pages/ringkasan.js';
import { renderTournamentsPage } from './pages/tournaments.js';
import { renderClassesPage } from './pages/classes.js';
import { renderKontingenPage } from './pages/kontingen.js';
import { renderAthletesPage, renderRegisterAthletePage, renderEligibleCheckboxes } from './pages/athletes.js';
import { renderKataTeamPage } from './pages/kata-team.js';
import { renderVerifyDocsPage, renderPaymentPage, renderLogsPage } from './pages/verify.js';
import { renderBracketPage } from './pages/bracket.js';
import { renderResultsPage } from './pages/results.js';
import { renderStandingsPage } from './pages/standings.js';
import { renderAdminsPage } from './pages/admins.js';
import { renderSettingsPage } from './pages/settings.js';
import { renderProfilePage } from './pages/user.js';

const state = structuredClone(initialState);

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('pakarate_theme', theme);
}

function toggleTheme() {
  applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  render();
}

function themeBtnHtml() {
  const isDark = state.theme === 'dark';
  return `<button class="btn-icon" data-action="toggle-theme" title="Ganti Tema (${isDark ? 'Terang' : 'Gelap'})">
    <i data-lucide="${isDark ? 'sun' : 'moon'}" style="width:17px;height:17px;"></i>
  </button>`;
}

function renderPublicHome() {
  const t = state.tournaments[0];
  return `
    <div style="min-height:100vh;display:flex;flex-direction:column;">
      <header class="landing-nav glass-panel">
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="brand-mark">PK</div>
          <div><div style="font-weight:800;line-height:1;">PAKARATE<span style="color:var(--primary);">.</span></div><div class="stat-sub" style="margin:0;">Tournament System</div></div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          ${themeBtnHtml()}
          <button class="btn btn-secondary btn-sm" data-role="kontingen">Login Kontingen</button>
          <button class="btn btn-primary btn-sm" data-role="super_admin">Buka Dashboard</button>
        </div>
      </header>

      <section class="hero">
        <div class="hero-grid">
          <div style="display:flex;flex-direction:column;gap:18px;">
            <div>${getBadge(t.status)}</div>
            <h1 class="hero-title">${t.name}</h1>
            <p class="stat-sub" style="font-size:1rem;max-width:560px;">${t.description}</p>
            <div style="display:flex;flex-wrap:wrap;gap:10px;font-size:0.86rem;">
              <span class="glass-panel" style="padding:8px 14px;border-radius:12px;">📅 ${t.startDate} – ${t.endDate}</span>
              <span class="glass-panel" style="padding:8px 14px;border-radius:12px;">📍 ${t.location}</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <button class="btn btn-primary" data-role="kontingen" data-nav="register-athlete">Daftar Kontingen Sekarang</button>
              <button class="btn btn-secondary" data-action="scroll-standings">Lihat Klasemen</button>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="bento-card">
              <div class="stat-label" style="margin-bottom:12px;">COUNTDOWN PERTANDINGAN</div>
              <div class="countdown-grid">
                <div class="countdown-cell"><div style="font-size:1.5rem;font-weight:800;" id="cd-days">00</div><div class="stat-sub">Hari</div></div>
                <div class="countdown-cell"><div style="font-size:1.5rem;font-weight:800;" id="cd-hours">00</div><div class="stat-sub">Jam</div></div>
                <div class="countdown-cell"><div style="font-size:1.5rem;font-weight:800;" id="cd-mins">00</div><div class="stat-sub">Menit</div></div>
                <div class="countdown-cell"><div style="font-size:1.5rem;font-weight:800;color:var(--primary);" id="cd-secs">00</div><div class="stat-sub">Detik</div></div>
              </div>
              <div style="border-top:1px solid var(--border-soft);margin-top:14px;padding-top:12px;display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:0.82rem;">
                <div><div class="stat-sub">Kontak Panitia</div><strong>${t.wa}</strong></div>
                <div><div class="stat-sub">Batas Daftar</div><strong>${t.deadline}</strong></div>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
              <div class="bento-card"><div class="stat-value" style="margin:0;">${t.kontingenCount}</div><div class="stat-sub">Kontingen Terdaftar</div></div>
              <div class="bento-card"><div class="stat-value" style="margin:0;">${t.athleteCount}</div><div class="stat-sub">Atlet Siap Tanding</div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="klasemen-public" style="max-width:1200px;width:100%;margin:0 auto 48px;padding:0 20px;">
        ${renderStandingsPage(state)}
      </section>
    </div>
  `;
}

function getPageHtml() {
  switch (state.page) {
    case 'ringkasan': return renderRingkasanPage(state);
    case 'tournaments': return renderTournamentsPage(state);
    case 'classes': return renderClassesPage(state);
    case 'kontingen': return renderKontingenPage(state);
    case 'athletes': return renderAthletesPage(state);
    case 'register-athlete': return renderRegisterAthletePage(state);
    case 'kata-team': return renderKataTeamPage(state);
    case 'verify-docs': return renderVerifyDocsPage(state);
    case 'verify-pay':
    case 'payment': return renderPaymentPage(state);
    case 'bracket': return renderBracketPage(state);
    case 'results': return renderResultsPage(state);
    case 'standings': return renderStandingsPage(state);
    case 'admins': return renderAdminsPage(state);
    case 'settings': return renderSettingsPage(state);
    case 'logs': return renderLogsPage(state);
    case 'profile': return renderProfilePage(state);
    default: return renderRingkasanPage(state);
  }
}

function renderDashboard() {
  const menus = MENUS[state.role] || [];
  const mobileMenus = menus.slice(0, 5);
  return `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand-box">
          <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" data-role="public">
            <div class="brand-mark">PK</div>
            <div><div style="font-weight:800;font-size:0.95rem;line-height:1;">PAKARATE<span style="color:var(--primary);">.</span></div><div class="stat-sub" style="margin:0;text-transform:uppercase;">${getRoleLabel(state.role)}</div></div>
          </div>
        </div>
        <nav class="nav-list">
          ${menus.map(m => `
            <button class="nav-item ${state.page === m.id ? 'active' : ''}" data-nav="${m.id}">
              <i data-lucide="${m.icon}" style="width:16px;height:16px;flex-shrink:0;"></i>
              <span>${m.label}</span>
            </button>
          `).join('')}
        </nav>
        <div style="padding:12px;border-top:1px solid var(--border-soft);">
          <button class="btn btn-secondary btn-sm" style="width:100%;" data-role="public"><i data-lucide="globe" style="width:14px;height:14px;"></i> Lihat Homepage</button>
        </div>
      </aside>

      <div class="main-area">
        <header class="topbar">
          <div class="stat-sub" style="display:flex;align-items:center;gap:8px;font-weight:600;">
            <span style="width:8px;height:8px;border-radius:999px;background:var(--success);"></span>
            <span>${state.tournaments[0].name}</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            ${themeBtnHtml()}
            <div class="role-switcher">
              <button class="role-btn ${state.role === 'super_admin' ? 'active' : ''}" data-role="super_admin">Super Admin</button>
              <button class="role-btn ${state.role === 'admin' ? 'active' : ''}" data-role="admin">Admin</button>
              <button class="role-btn ${state.role === 'kontingen' ? 'active' : ''}" data-role="kontingen">Kontingen</button>
            </div>
          </div>
        </header>

        <main class="content">${getPageHtml()}</main>
      </div>

      <nav class="bottom-nav">
        ${mobileMenus.map(m => `
          <button class="bottom-nav-btn ${state.page === m.id ? 'active' : ''}" data-nav="${m.id}">
            <i data-lucide="${m.icon}" style="width:17px;height:17px;"></i>
            <span>${m.label.split(' ')[0]}</span>
          </button>
        `).join('')}
      </nav>
    </div>
  `;
}

function bindEvents() {
  document.querySelectorAll('[data-action="toggle-theme"]').forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });

  document.querySelectorAll('[data-role]').forEach(el => {
    el.addEventListener('click', () => {
      state.role = el.dataset.role;
      const target = el.dataset.nav || (state.role === 'public' ? 'home' : 'ringkasan');
      state.page = resolveRoute(state, target);
      render();
      showToast(`Beralih ke tampilan: ${getRoleLabel(state.role)}`, 'info');
    });
  });

  document.querySelectorAll('[data-nav]').forEach(el => {
    if (el.hasAttribute('data-role')) return;
    el.addEventListener('click', () => {
      state.page = resolveRoute(state, el.dataset.nav);
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  document.querySelector('[data-action="scroll-standings"]')?.addEventListener('click', () => {
    document.getElementById('klasemen-public')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => copyText(btn.dataset.copy, showToast));
  });

  // Dynamic Eligible Class Filter on Pendaftaran Atlet
  const updateEligible = () => {
    const box = document.getElementById('eligible-classes-box');
    if (!box) return;
    const dob = document.getElementById('reg-dob')?.value;
    const gender = document.getElementById('reg-gender')?.value;
    const weight = document.getElementById('reg-weight')?.value;
    const eligible = filterEligibleClasses(state.classes, { dob, gender, weight }, state.tournaments[0].startDate);
    box.innerHTML = renderEligibleCheckboxes(eligible);
  };
  ['reg-dob', 'reg-gender', 'reg-weight'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', updateEligible);
    document.getElementById(id)?.addEventListener('input', updateEligible);
  });

  document.getElementById('form-register-athlete')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const nik = document.getElementById('reg-nik').value.trim();
    const dob = document.getElementById('reg-dob').value;
    const gender = document.getElementById('reg-gender').value;
    const weight = Number(document.getElementById('reg-weight').value);
    if (!/^\d{16}$/.test(nik)) return showToast('NIK harus tepat 16 digit angka.', 'error');
    if (state.athletes.some(a => a.tournamentId === state.activeTournamentId && a.nik === nik)) {
      return showToast('NIK sudah terdaftar pada pertandingan ini.', 'error');
    }
    const chosen = [...document.querySelectorAll('input[name="reg-class"]:checked')].map(c => c.value);
    const k = state.kontingens.find(x => x.id === state.activeKontingenId) || state.kontingens[0];
    state.athletes.unshift({
      id: 'A-' + String(Date.now()).slice(-4),
      tournamentId: state.activeTournamentId,
      kontingenId: k.id,
      name, nik, dob, gender, weight,
      kontingen: k.name,
      classes: chosen.length ? chosen : ['Menunggu pemilihan kelas'],
      docType: 'PDF', docName: `Dokumen_${name.split(' ')[0]}.pdf`,
      status: 'Menunggu', note: ''
    });
    state.logs.unshift({ id: 'L-' + Date.now(), action: 'Pendaftaran Atlet Baru', target: `${name} (${k.name})`, status: 'Menunggu', admin: 'Sistem', time: 'Baru saja' });
    showToast(`Atlet ${name} berhasil didaftarkan!`);
    state.page = 'athletes';
    render();
  });

  // Edit Athlete Warning Modal
  document.querySelectorAll('[data-action="edit-athlete-warn"]').forEach(btn => {
    btn.addEventListener('click', () => {
      openModal(`
        <div style="display:flex;flex-direction:column;gap:14px;">
          <h3 style="font-size:1.1rem;font-weight:800;">Konfirmasi Edit Data Atlet</h3>
          <p class="stat-sub" style="font-size:0.88rem;">Anda akan mengubah data <strong>${btn.dataset.name}</strong>. Status verifikasi otomatis kembali menjadi <strong>Menunggu</strong>, kelas disaring ulang, dan pembayaran diverifikasi ulang jika kelas berubah.</p>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button class="btn btn-secondary btn-sm" id="m-close">Batal</button>
            <button class="btn btn-primary btn-sm" id="m-ok">Lanjutkan</button>
          </div>
        </div>
      `, '480px');
      document.getElementById('m-close')?.addEventListener('click', closeModal);
      document.getElementById('m-ok')?.addEventListener('click', () => {
        closeModal();
        showToast('Perubahan disimpan. Status diubah ke Menunggu.', 'info');
      });
    });
  });

  // Preview Dokumen Modal
  document.querySelectorAll('[data-action="preview-doc"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const a = state.athletes.find(x => x.id === btn.dataset.id);
      if (!a) return;
      openModal(`
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div><h3 style="font-size:1.05rem;font-weight:800;">Preview Dokumen: ${a.name}</h3><div class="stat-sub">${a.kontingen} • ${a.docName}</div></div>
            <button class="btn-icon" id="m-close">✕</button>
          </div>
          <div style="height:180px;border-radius:14px;background:var(--bg-input);border:1px dashed var(--border-strong);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">
            <i data-lucide="file-image" style="width:36px;height:36px;color:var(--text-muted);"></i>
            <div style="font-weight:600;font-size:0.86rem;">Simulasi Preview ${a.docType} — ${a.docName}</div>
            <div class="stat-sub">NIK: ${a.nik} • Lahir: ${a.dob}</div>
          </div>
          <div class="form-group">
            <label>Catatan Verifikator</label>
            <textarea id="verif-note" rows="2" class="neo-input" placeholder="Tambahkan catatan...">${a.note || ''}</textarea>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button class="btn btn-danger btn-sm" id="doc-reject">Tolak</button>
            <button class="btn btn-success btn-sm" id="doc-valid">Tandai Valid</button>
          </div>
        </div>
      `, '500px');
      document.getElementById('m-close')?.addEventListener('click', closeModal);
      const saveDoc = (st) => {
        a.status = st;
        a.note = document.getElementById('verif-note')?.value || '';
        state.logs.unshift({ id: 'L-' + Date.now(), action: st === 'Valid' ? 'Validasi Dokumen' : 'Tolak Dokumen', target: `${a.name} (${a.kontingen})`, status: st, admin: getRoleLabel(state.role), time: 'Baru saja' });
        closeModal(); render();
        showToast(`Dokumen ${a.name}: ${st}`, st === 'Valid' ? 'success' : 'error');
      };
      document.getElementById('doc-valid')?.addEventListener('click', () => saveDoc('Valid'));
      document.getElementById('doc-reject')?.addEventListener('click', () => saveDoc('Ditolak'));
    });
  });

  // Verifikasi Pembayaran
  document.querySelectorAll('[data-pay-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = state.kontingens.find(x => x.id === btn.dataset.id);
      if (!k) return;
      k.paymentStatus = btn.dataset.payAction;
      state.logs.unshift({ id: 'L-' + Date.now(), action: 'Verifikasi Pembayaran', target: `${k.name}`, status: k.paymentStatus, admin: getRoleLabel(state.role), time: 'Baru saja' });
      render();
      showToast(`Pembayaran ${k.name}: ${k.paymentStatus}`, k.paymentStatus === 'Lunas' ? 'success' : 'error');
    });
  });

  // Tambah Pertandingan Modal
  document.querySelectorAll('[data-action="open-add-tournament"]').forEach(btn => {
    btn.addEventListener('click', () => {
      openModal(`
        <form id="form-add-tournament" style="display:flex;flex-direction:column;gap:14px;">
          <h3 style="font-size:1.1rem;font-weight:800;">Tambah Pertandingan Baru</h3>
          <div class="form-grid">
            <div class="form-group" style="grid-column:span 2;"><label>Nama Pertandingan</label><input required id="t-name" class="neo-input" placeholder="Piala Gubernur Sulsel 2027" /></div>
            <div class="form-group"><label>Tanggal Mulai</label><input required id="t-start" type="date" class="neo-input" value="2027-03-10" /></div>
            <div class="form-group"><label>Tanggal Selesai</label><input required id="t-end" type="date" class="neo-input" value="2027-03-12" /></div>
            <div class="form-group"><label>Lokasi</label><input required id="t-loc" class="neo-input" placeholder="GOR / Sport Center" /></div>
            <div class="form-group"><label>Status</label><select id="t-status" class="neo-input"><option>Draft</option><option>Pendaftaran Dibuka</option></select></div>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" class="btn btn-secondary btn-sm" id="m-close">Batal</button>
            <button type="submit" class="btn btn-primary btn-sm">Simpan Pertandingan</button>
          </div>
        </form>
      `);
      document.getElementById('m-close')?.addEventListener('click', closeModal);
      document.getElementById('form-add-tournament')?.addEventListener('submit', (e) => {
        e.preventDefault();
        state.tournaments.unshift({
          id: 'T-' + String(state.tournaments.length + 1).padStart(3, '0'),
          name: document.getElementById('t-name').value.trim(),
          description: 'Kejuaraan karate terbaru.',
          startDate: document.getElementById('t-start').value,
          endDate: document.getElementById('t-end').value,
          deadline: document.getElementById('t-start').value,
          location: document.getElementById('t-loc').value.trim(),
          kontingenCount: 0, athleteCount: 0,
          status: document.getElementById('t-status').value,
          fees: { kontingen: 250000, open: 200000, festival: 150000, kataTeam: 450000 },
          bank: { name: 'Bank Mandiri', acc: '170-00-0987654-3', holder: 'Panitia' },
          wa: '0812-3456-7890', thirdPlaceMode: 'Juara 3 Bersama'
        });
        closeModal(); render();
        showToast('Pertandingan berhasil ditambahkan!');
      });
    });
  });

  // Pengaturan Juara 3 Modal
  document.querySelector('[data-action="open-third-place"]')?.addEventListener('click', () => {
    const t = state.tournaments[0];
    openModal(`
      <div style="display:flex;flex-direction:column;gap:14px;">
        <h3 style="font-size:1.1rem;font-weight:800;">Pengaturan Juara 3</h3>
        <label style="display:flex;gap:10px;padding:12px;border-radius:12px;background:var(--bg-input);border:1px solid var(--border-soft);cursor:pointer;">
          <input type="radio" name="thirdMode" value="Juara 3 Bersama" ${t.thirdPlaceMode === 'Juara 3 Bersama' ? 'checked' : ''} />
          <div><strong>Juara 3 Bersama (Default)</strong><div class="stat-sub">Kedua semifinalis kalah otomatis meraih perunggu.</div></div>
        </label>
        <label style="display:flex;gap:10px;padding:12px;border-radius:12px;background:var(--bg-input);border:1px solid var(--border-soft);cursor:pointer;">
          <input type="radio" name="thirdMode" value="Perebutan Juara 3" ${t.thirdPlaceMode === 'Perebutan Juara 3' ? 'checked' : ''} />
          <div><strong>Perebutan Juara 3 Khusus</strong><div class="stat-sub">Diadakan pertandingan khusus penentuan perunggu.</div></div>
        </label>
        <div style="display:flex;justify-content:flex-end;"><button class="btn btn-primary btn-sm" id="save-third">Simpan</button></div>
      </div>
    `, '460px');
    document.getElementById('save-third')?.addEventListener('click', () => {
      const checked = document.querySelector('input[name="thirdMode"]:checked');
      if (checked) t.thirdPlaceMode = checked.value;
      closeModal(); render();
      showToast('Konfigurasi Juara 3 disimpan!');
    });
  });

  document.querySelector('[data-action="toast-bracket"]')?.addEventListener('click', () => showToast('Bagan berhasil di-generate ulang!'));

  // Input Hasil Pertandingan
  document.getElementById('form-add-result')?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.resultsHistory.unshift({
      id: 'R-' + Date.now(),
      className: document.getElementById('res-class').value,
      gold: document.getElementById('res-gold').value.trim(),
      silver: document.getElementById('res-silver').value.trim(),
      bronze: state.tournaments[0].thirdPlaceMode,
      mode: state.tournaments[0].thirdPlaceMode,
      time: 'Baru saja'
    });
    showToast('Hasil pertandingan disimpan!');
    render();
  });

  // Password Generator & Tambah Admin
  document.querySelector('[data-action="gen-pwd"]')?.addEventListener('click', () => {
    const len = Number(document.getElementById('pw-len')?.value || 6);
    const out = document.getElementById('pw-output');
    if (out) out.value = generateSecurePassword(len);
  });
  document.querySelector('[data-action="copy-pwd"]')?.addEventListener('click', () => {
    const val = document.getElementById('pw-output')?.value;
    if (val) copyText(val, showToast);
  });
  document.querySelector('[data-action="open-add-admin"]')?.addEventListener('click', () => {
    openModal(`
      <form id="form-add-admin" style="display:flex;flex-direction:column;gap:12px;">
        <h3 style="font-size:1.05rem;font-weight:800;">Buat Akun Admin Baru</h3>
        <input required id="adm-name" class="neo-input" placeholder="Nama Lengkap" />
        <input required id="adm-email" type="email" class="neo-input" placeholder="Email Admin" />
        <div style="display:flex;gap:8px;">
          <input id="modal-pw" readonly value="${generateSecurePassword(6)}" class="neo-input" style="font-family:monospace;" />
          <button type="button" class="btn btn-secondary btn-sm" id="modal-gen">Acak 8</button>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" class="btn btn-secondary btn-sm" id="m-close">Batal</button>
          <button type="submit" class="btn btn-primary btn-sm">Simpan Admin</button>
        </div>
      </form>
    `, '440px');
    document.getElementById('m-close')?.addEventListener('click', closeModal);
    document.getElementById('modal-gen')?.addEventListener('click', () => {
      document.getElementById('modal-pw').value = generateSecurePassword(8);
    });
    document.getElementById('form-add-admin')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.admins.unshift({
        id: 'ADM-' + String(state.admins.length + 1).padStart(2, '0'),
        name: document.getElementById('adm-name').value.trim(),
        email: document.getElementById('adm-email').value.trim(),
        role: 'Admin Verifikator', status: 'Aktif', lastLogin: 'Belum login'
      });
      closeModal(); render();
      showToast('Akun Admin dibuat!');
    });
  });

  // Profil Kontingen
  document.getElementById('form-profile')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const k = state.kontingens.find(x => x.id === state.activeKontingenId) || state.kontingens[0];
    k.name = document.getElementById('prof-name').value.trim();
    k.city = document.getElementById('prof-city').value.trim();
    k.manager = document.getElementById('prof-manager').value.trim();
    k.phone = document.getElementById('prof-phone').value.trim();
    showToast('Profil kontingen berhasil diperbarui!');
  });

  updateCountdown();
}

function updateCountdown() {
  const dEl = document.getElementById('cd-days');
  if (!dEl) return;
  const target = new Date(state.tournaments[0].startDate + 'T08:00:00').getTime();
  const diff = Math.max(0, target - Date.now());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  dEl.textContent = String(d).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(h).padStart(2, '0');
  document.getElementById('cd-mins').textContent = String(m).padStart(2, '0');
  document.getElementById('cd-secs').textContent = String(s).padStart(2, '0');
}

function render() {
  const app = document.getElementById('app');
  if (!app) return;
  app.innerHTML = state.role === 'public' ? renderPublicHome() : renderDashboard();
  window.lucide?.createIcons();
  bindEvents();
}

document.getElementById('modal-root')?.addEventListener('click', (e) => {
  if (e.target.id === 'modal-root') closeModal();
});

setInterval(updateCountdown, 1000);
applyTheme(state.theme);
render();
