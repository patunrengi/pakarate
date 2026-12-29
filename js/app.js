import { initialState } from './data/dummy.js';
import { ROLE_MENUS, loginAs } from './auth.js';
import { formatRupiah, maskNik, calcAge, generateSecurePassword, filterEligibleClasses, computeStandings } from './components/helpers.js';
import { showToast, openModal, closeModal, badgeStatus } from './components/ui.js';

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

function themeButtonHtml() {
  const isDark = state.theme === 'dark';
  return `<button class="btn-icon" id="btn-toggle-theme" title="Ganti Tema (${isDark ? 'Mode Terang' : 'Mode Gelap'})">${isDark ? '☀️' : '🌙'}</button>`;
}

function renderLanding() {
  const t = state.tournaments[0];
  const standings = computeStandings(state);
  return `
    <div style="min-height:100vh;">
      <header class="landing-nav">
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="brand-mark">P</div>
          <div>
            <div class="brand-name">PAKARATE</div>
            <div class="brand-sub">Tournament System</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          ${themeButtonHtml()}
          <button class="btn btn-secondary btn-sm" data-login="user">Masuk Kontingen</button>
          <button class="btn btn-primary btn-sm" data-login="superadmin">Portal Admin</button>
        </div>
      </header>

      <section class="hero">
        <span class="badge badge-info">${t.status}</span>
        <h1 class="hero-title">${t.name}</h1>
        <p style="color:var(--text-muted);max-width:640px;margin:0 auto;">${t.description} • ${t.location} • ${t.startDate} s.d. ${t.endDate}</p>

        <div class="countdown-row" id="countdown-box"></div>

        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-top:20px;">
          <button class="btn btn-primary" data-login="user">Daftar / Masuk Kontingen</button>
          <button class="btn btn-secondary" data-login="admin">Masuk sebagai Admin</button>
          <button class="btn btn-secondary" data-login="superadmin">Masuk Super Admin</button>
        </div>
      </section>

      <section style="max-width:1100px;margin:0 auto 48px;padding:0 20px;">
        <div class="card">
          <div class="card-title">
            <span>Klasemen Medali Publik</span>
            <span class="badge badge-neutral">Live Update</span>
          </div>
          <div class="table-wrap">
            <table class="table">
              <thead><tr><th>Peringkat</th><th>Kontingen</th><th>Emas</th><th>Perak</th><th>Perunggu</th><th>Total</th></tr></thead>
              <tbody>
                ${standings.map((s, i) => `
                  <tr class="${i < 3 ? `podium-${i + 1}` : ''}">
                    <td>#${i + 1}</td>
                    <td><strong>${s.name}</strong><div class="stat-sub">${s.city}</div></td>
                    <td>${s.gold}</td><td>${s.silver}</td><td>${s.bronze}</td><td><strong>${s.total}</strong></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderPageContent() {
  const role = state.currentUser.role;
  const route = state.activeRoute;
  const t = state.tournaments[0];

  if (route === 'ringkasan') {
    const totalRevenue = state.kontingen.filter(k => k.paymentStatus === 'Lunas').length * t.feeKontingen + state.athletes.length * t.feeOpen;
    return `
      <div class="bento-grid">
        <div class="card col-span-3"><div class="stat-label">Total Kontingen</div><div class="stat-value">${state.kontingen.length}</div><div class="stat-sub">Terdaftar aktif</div></div>
        <div class="card col-span-3"><div class="stat-label">Total Atlet</div><div class="stat-value">${state.athletes.length}</div><div class="stat-sub">${state.athletes.filter(a => a.docStatus === 'Valid').length} dokumen valid</div></div>
        <div class="card col-span-3"><div class="stat-label">Total Kelas</div><div class="stat-value">${state.classes.length}</div><div class="stat-sub">Open & Festival</div></div>
        <div class="card col-span-3"><div class="stat-label">Total Pendapatan</div><div class="stat-value" style="font-size:1.35rem;">${formatRupiah(totalRevenue)}</div><div class="stat-sub">Estimasi terkumpul</div></div>

        <div class="card col-span-8">
          <div class="card-title"><span>Aktivitas Terbaru</span><span class="badge badge-info">${role.toUpperCase()}</span></div>
          <div class="table-wrap">
            <table class="table">
              <thead><tr><th>Aktivitas</th><th>Aktor</th><th>Waktu</th></tr></thead>
              <tbody>
                ${state.auditLogs.map(l => `<tr><td>${l.action}</td><td>${l.actor}</td><td class="stat-sub">${l.time}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card col-span-4">
          <div class="card-title"><span>Quick Action</span></div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${role === 'superadmin' ? `
              <button class="btn btn-primary" data-nav="bracket">Generate Bagan Otomatis</button>
              <button class="btn btn-secondary" data-nav="admins">Tambah Admin + Password</button>
            ` : ''}
            <button class="btn btn-secondary" data-nav="athletes">Lihat Data Atlet</button>
            <button class="btn btn-secondary" data-nav="${role === 'user' ? 'user-payment' : 'verify-pay'}">Cek Status Pembayaran</button>
          </div>
        </div>
      </div>
    `;
  }

  if (route === 'tournaments') {
    return `
      <div class="card">
        <div class="card-title"><span>Manajemen Pertandingan</span></div>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Pertandingan</th><th>Jadwal</th><th>Lokasi</th><th>Biaya Open</th><th>Status</th></tr></thead>
            <tbody>
              ${state.tournaments.map(tr => `
                <tr>
                  <td><strong>${tr.name}</strong><div class="stat-sub">Batas: ${tr.regDeadline}</div></td>
                  <td>${tr.startDate} s.d. ${tr.endDate}</td>
                  <td>${tr.location}</td>
                  <td>${formatRupiah(tr.feeOpen)}</td>
                  <td>${badgeStatus(tr.status)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  if (route === 'classes') {
    return `
      <div class="card">
        <div class="card-title"><span>Kelas Pertandingan (Open & Festival)</span></div>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Nama Kelas</th><th>Tipe</th><th>Jenis</th><th>Gender</th><th>Usia</th><th>Berat</th></tr></thead>
            <tbody>
              ${state.classes.map(c => `
                <tr>
                  <td><strong>${c.name}</strong><div class="stat-sub">${c.note}</div></td>
                  <td><span class="badge ${c.type === 'Open' ? 'badge-info' : 'badge-neutral'}">${c.type}</span></td>
                  <td>${c.kind}</td>
                  <td>${c.gender}</td>
                  <td>${c.minAge}-${c.maxAge} th</td>
                  <td>${c.kind === 'Kumite Perorangan' ? `${c.minWeight}-${c.maxWeight} kg` : '-'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  if (route === 'kontingen') {
    return `
      <div class="card">
        <div class="card-title"><span>Data Kontingen</span></div>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Kontingen</th><th>Kota</th><th>Manajer</th><th>Telepon</th><th>Status Pembayaran</th></tr></thead>
            <tbody>
              ${state.kontingen.map(k => `
                <tr><td><strong>${k.name}</strong></td><td>${k.city}</td><td>${k.manager}</td><td>${k.phone}</td><td>${badgeStatus(k.paymentStatus)}</td></tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  if (route === 'athletes' || route === 'user-register') {
    const list = role === 'user' ? state.athletes.filter(a => a.kontingenId === state.currentUser.kontingenId) : state.athletes;
    return `
      <div class="card">
        <div class="card-title">
          <span>${route === 'user-register' ? 'Pendaftaran Atlet Baru' : 'Data Atlet'}</span>
          <button class="btn btn-primary btn-sm" id="btn-add-athlete">+ Tambah Atlet</button>
        </div>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Atlet</th><th>NIK (Masked)</th><th>Usia / BB</th><th>Kelas</th><th>Dokumen</th></tr></thead>
            <tbody>
              ${list.map(a => `
                <tr>
                  <td><div style="display:flex;align-items:center;gap:10px;"><div class="avatar">${a.name.slice(0,2).toUpperCase()}</div><div><strong>${a.name}</strong><div class="stat-sub">${a.gender}</div></div></div></td>
                  <td>${maskNik(a.nik)}</td>
                  <td>${calcAge(a.dob, t.startDate)} th / ${a.weight} kg</td>
                  <td>${a.classes.length} kelas</td>
                  <td>${badgeStatus(a.docStatus)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  if (route === 'kata-team') {
    return `
      <div class="bento-grid">
        ${state.kataTeams.map(kt => `
          <div class="card col-span-6">
            <div class="card-title"><span>${kt.name}</span>${badgeStatus(kt.status)}</div>
            <p class="stat-sub" style="margin-bottom:10px;">Open Kata Beregu • ${kt.gender} • Tarif: ${formatRupiah(kt.fee)}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${kt.memberIds.map(id => {
                const a = state.athletes.find(x => x.id === id);
                return `<span class="badge badge-neutral">${a ? a.name : id}</span>`;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  if (route === 'verify-doc') {
    return `
      <div class="card">
        <div class="card-title"><span>Verifikasi Dokumen Atlet</span></div>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Atlet</th><th>NIK (Masked)</th><th>Dokumen</th><th>Status</th><th>Aksi</th></tr></thead>
            <tbody>
              ${state.athletes.map(a => `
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
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  if (route === 'verify-pay' || route === 'user-payment') {
    const list = role === 'user' ? state.kontingen.filter(k => k.id === state.currentUser.kontingenId) : state.kontingen;
    return `
      <div class="card">
        <div class="card-title"><span>${route === 'user-payment' ? 'Pembayaran Kontingen' : 'Verifikasi Pembayaran'}</span></div>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Kontingen</th><th>Bukti Transfer</th><th>Status</th>${role !== 'user' ? '<th>Aksi</th>' : ''}</tr></thead>
            <tbody>
              ${list.map(k => `
                <tr>
                  <td><strong>${k.name}</strong><div class="stat-sub">${t.bankName} ${t.accountNumber}</div></td>
                  <td>${k.proofName || '-'}</td>
                  <td>${badgeStatus(k.paymentStatus)}</td>
                  ${role !== 'user' ? `<td>
                    <button class="btn btn-success btn-sm" data-pay-action="Lunas" data-id="${k.id}">Lunas</button>
                    <button class="btn btn-danger btn-sm" data-pay-action="Ditolak" data-id="${k.id}">Tolak</button>
                  </td>` : ''}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  if (route === 'bracket') {
    const eligible = state.athletes.filter(a => {
      const k = state.kontingen.find(x => x.id === a.kontingenId);
      return a.docStatus === 'Valid' && k && k.paymentStatus === 'Lunas';
    });
    return `
      <div class="card">
        <div class="card-title">
          <span>Bagan Pertandingan Otomatis (${eligible.length} atlet siap bertanding)</span>
          <button class="btn btn-secondary btn-sm" id="btn-bracket-config">Mode Juara 3: ${t.thirdPlaceMode === 'shared' ? 'Juara 3 Bersama' : 'Perebutan Juara 3'}</button>
        </div>
        <div class="bracket-grid">
          <div class="bracket-round">
            <div class="stat-label">Semifinal</div>
            <div class="bracket-match">
              <div class="bracket-slot winner"><span>${eligible[0]?.name || 'BYE'}</span><span>1</span></div>
              <div class="bracket-slot"><span>${eligible[1]?.name || 'BYE'}</span><span>0</span></div>
            </div>
            <div class="bracket-match">
              <div class="bracket-slot winner"><span>${eligible[2]?.name || 'BYE'}</span><span>2</span></div>
              <div class="bracket-slot"><span>BYE</span><span>-</span></div>
            </div>
          </div>
          <div class="bracket-round">
            <div class="stat-label">Final</div>
            <div class="bracket-match">
              <div class="bracket-slot winner"><span>${eligible[0]?.name || 'TBD'}</span><span>🏆</span></div>
              <div class="bracket-slot"><span>${eligible[2]?.name || 'TBD'}</span><span>-</span></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (route === 'results') {
    return `
      <div class="card">
        <div class="card-title"><span>Hasil Pertandingan</span></div>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Kelas</th><th>Emas</th><th>Perak</th><th>Perunggu</th><th>Tanggal</th></tr></thead>
            <tbody>
              ${state.results.map(r => {
                const c = state.classes.find(x => x.id === r.classId);
                const g = state.kontingen.find(x => x.id === r.gold);
                const s = state.kontingen.find(x => x.id === r.silver);
                return `<tr><td>${c?.name || r.classId}</td><td>${g?.name || '-'}</td><td>${s?.name || '-'}</td><td>${r.bronze1 ? 'Terisi' : '-'}</td><td>${r.date}</td></tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  if (route === 'standings') {
    const standings = computeStandings(state);
    return `
      <div class="card">
        <div class="card-title"><span>Klasemen Medali</span></div>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Peringkat</th><th>Kontingen</th><th>Emas</th><th>Perak</th><th>Perunggu</th><th>Total</th></tr></thead>
            <tbody>
              ${standings.map((s, i) => `
                <tr class="${i < 3 ? `podium-${i + 1}` : ''}"><td>#${i + 1}</td><td><strong>${s.name}</strong></td><td>${s.gold}</td><td>${s.silver}</td><td>${s.bronze}</td><td><strong>${s.total}</strong></td></tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  if (route === 'admins') {
    return `
      <div class="card">
        <div class="card-title"><span>Manajemen Admin & Password Generator</span></div>
        <div class="form-grid" style="margin-bottom:20px;">
          <div class="form-group">
            <label>Panjang Password (default 6)</label>
            <input type="number" id="pwd-length" class="form-control" value="6" min="6" max="24" />
          </div>
          <div class="form-group">
            <label>Hasil Generator</label>
            <input type="text" id="pwd-output" class="form-control" readonly placeholder="Klik Generate" />
          </div>
          <div class="form-group" style="justify-content:flex-end;flex-direction:row;align-items:flex-end;gap:8px;">
            <button class="btn btn-primary" id="btn-gen-pwd">Generate Password</button>
            <button class="btn btn-secondary" id="btn-copy-pwd">Copy</button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Nama</th><th>Email</th><th>Role</th><th>Status</th></tr></thead>
            <tbody>
              ${state.admins.map(a => `<tr><td><strong>${a.name}</strong></td><td>${a.email}</td><td>${a.role}</td><td>${badgeStatus('Valid')}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  return `
    <div class="card">
      <div class="card-title"><span>${route === 'settings' ? 'Pengaturan Sistem' : route === 'audit-log' ? 'Riwayat Verifikasi' : 'Profil Kontingen'}</span></div>
      <p class="stat-sub">Semua perubahan UI, tema (${state.theme}), dan alur data siap disambungkan ke Supabase Auth & PostgreSQL.</p>
    </div>
  `;
}

function renderApp() {
  const menus = ROLE_MENUS[state.currentUser.role] || [];
  const mobileMenus = menus.slice(0, 5);

  return `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand">
          <div class="brand-mark">P</div>
          <div>
            <div class="brand-name">PAKARATE</div>
            <div class="brand-sub">${state.currentUser.role.toUpperCase()}</div>
          </div>
        </div>
        <nav class="nav-list">
          ${menus.map(m => `
            <button class="nav-item ${state.activeRoute === m.id ? 'active' : ''}" data-nav="${m.id}">
              <span>${m.icon}</span><span>${m.label}</span>
            </button>
          `).join('')}
        </nav>
        <button class="nav-item" id="btn-logout" style="margin-top:12px;color:var(--danger);">🚪 Keluar</button>
      </aside>

      <div class="main-area">
        <header class="topbar">
          <div>
            <h2 style="font-size:1.1rem;font-weight:800;">${menus.find(m => m.id === state.activeRoute)?.label || 'Ringkasan'}</h2>
            <div class="stat-sub">${state.currentUser.name}</div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            ${themeButtonHtml()}
            <button class="btn btn-secondary btn-sm" id="btn-logout-top">Keluar</button>
          </div>
        </header>

        <main class="content">
          ${renderPageContent()}
        </main>
      </div>

      <nav class="bottom-nav">
        ${mobileMenus.map(m => `
          <button class="bottom-nav-btn ${state.activeRoute === m.id ? 'active' : ''}" data-nav="${m.id}">
            <span style="font-size:1.05rem;">${m.icon}</span>
            <span>${m.label.split(' ')[0]}</span>
          </button>
        `).join('')}
      </nav>
    </div>
  `;
}

function bindEvents() {
  document.getElementById('btn-toggle-theme')?.addEventListener('click', toggleTheme);

  document.querySelectorAll('[data-login]').forEach(btn => {
    btn.addEventListener('click', () => {
      loginAs(state, btn.dataset.login);
      showToast(`Masuk sebagai ${state.currentUser.role.toUpperCase()}`);
      render();
    });
  });

  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeRoute = btn.dataset.nav;
      render();
    });
  });

  const handleLogout = () => {
    state.currentUser = null;
    render();
  };
  document.getElementById('btn-logout')?.addEventListener('click', handleLogout);
  document.getElementById('btn-logout-top')?.addEventListener('click', handleLogout);

  // Verifikasi dokumen
  document.querySelectorAll('[data-doc-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const a = state.athletes.find(x => x.id === btn.dataset.id);
      if (a) {
        a.docStatus = btn.dataset.docAction;
        state.auditLogs.unshift({ id: Date.now(), action: `Dokumen ${a.name} diubah ke ${a.docStatus}`, actor: state.currentUser.name, time: 'Baru saja' });
        showToast(`Dokumen ${a.name}: ${a.docStatus}`);
        render();
      }
    });
  });

  // Verifikasi pembayaran
  document.querySelectorAll('[data-pay-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = state.kontingen.find(x => x.id === btn.dataset.id);
      if (k) {
        k.paymentStatus = btn.dataset.payAction;
        state.auditLogs.unshift({ id: Date.now(), action: `Pembayaran ${k.name} diubah ke ${k.paymentStatus}`, actor: state.currentUser.name, time: 'Baru saja' });
        showToast(`Pembayaran ${k.name}: ${k.paymentStatus}`);
        render();
      }
    });
  });

  // Password Generator
  document.getElementById('btn-gen-pwd')?.addEventListener('click', () => {
    const len = parseInt(document.getElementById('pwd-length').value, 10) || 6;
    document.getElementById('pwd-output').value = generateSecurePassword(Math.max(6, len));
  });
  document.getElementById('btn-copy-pwd')?.addEventListener('click', () => {
    const val = document.getElementById('pwd-output')?.value;
    if (!val) return showToast('Generate password terlebih dahulu', 'warning');
    navigator.clipboard.writeText(val);
    showToast('Password disalin ke clipboard');
  });

  // Bracket mode modal
  document.getElementById('btn-bracket-config')?.addEventListener('click', () => {
    const t = state.tournaments[0];
    openModal('Pengaturan Bagan — Juara 3', `
      <div style="display:flex;flex-direction:column;gap:10px;">
        <label style="display:flex;gap:8px;align-items:center;"><input type="radio" name="third" value="shared" ${t.thirdPlaceMode === 'shared' ? 'checked' : ''} /> Juara 3 bersama (default)</label>
        <label style="display:flex;gap:8px;align-items:center;"><input type="radio" name="third" value="playoff" ${t.thirdPlaceMode === 'playoff' ? 'checked' : ''} /> Perebutan juara 3 melalui pertandingan khusus</label>
      </div>
    `, `<button class="btn btn-primary" id="save-bracket-cfg">Simpan Pengaturan</button>`);
    document.getElementById('save-bracket-cfg')?.addEventListener('click', () => {
      const checked = document.querySelector('input[name="third"]:checked');
      if (checked) t.thirdPlaceMode = checked.value;
      closeModal();
      showToast('Pengaturan bagan disimpan');
      render();
    });
  });

  // Tambah Atlet Modal
  document.getElementById('btn-add-athlete')?.addEventListener('click', () => {
    openModal('Pendaftaran Atlet Baru', `
      <div class="form-grid">
        <div class="form-group"><label>Nama Lengkap</label><input id="m-name" class="form-control" placeholder="Nama atlet" /></div>
        <div class="form-group"><label>NIK (16 digit angka)</label><input id="m-nik" class="form-control" maxlength="16" placeholder="7371..." /></div>
        <div class="form-group"><label>Tanggal Lahir</label><input id="m-dob" type="date" class="form-control" value="2014-05-01" /></div>
        <div class="form-group"><label>Gender</label><select id="m-gender" class="form-control"><option>Putra</option><option>Putri</option></select></div>
        <div class="form-group"><label>Berat Badan (kg)</label><input id="m-weight" type="number" class="form-control" value="42" /></div>
      </div>
    `, `<button class="btn btn-primary" id="save-athlete">Simpan Atlet</button>`);
    document.getElementById('save-athlete')?.addEventListener('click', () => {
      const name = document.getElementById('m-name').value.trim();
      const nik = document.getElementById('m-nik').value.trim();
      if (!name || !/^\d{16}$/.test(nik)) return showToast('Nama wajib diisi dan NIK harus 16 digit angka', 'danger');
      if (state.athletes.some(a => a.tournamentId === 'T-001' && a.nik === nik)) return showToast('NIK sudah terdaftar pada pertandingan ini', 'danger');
      const dob = document.getElementById('m-dob').value;
      const gender = document.getElementById('m-gender').value;
      const weight = Number(document.getElementById('m-weight').value);
      const eligible = filterEligibleClasses(state.classes, { dob, gender, weight }, state.tournaments[0].startDate);
      state.athletes.unshift({
        id: 'A-' + Date.now(), tournamentId: 'T-001', kontingenId: state.currentUser.kontingenId || 'K-01',
        name, nik, dob, gender, weight, docName: 'dokumen-baru.pdf', docStatus: 'Menunggu', docNote: '',
        classes: eligible.slice(0, 1).map(c => c.id)
      });
      closeModal();
      showToast(`Atlet ${name} ditambahkan (Status: Menunggu Verifikasi)`);
      render();
    });
  });

  // Countdown pada Landing Page
  const cd = document.getElementById('countdown-box');
  if (cd) {
    const target = new Date(state.tournaments[0].startDate).getTime();
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    cd.innerHTML = `
      <div class="countdown-box"><div class="stat-value">${d}</div><div class="stat-sub">Hari</div></div>
      <div class="countdown-box"><div class="stat-value">${h}</div><div class="stat-sub">Jam</div></div>
      <div class="countdown-box"><div class="stat-value">${m}</div><div class="stat-sub">Menit</div></div>
    `;
  }
}

function render() {
  const root = document.getElementById('app');
  if (!root) return;
  root.innerHTML = state.currentUser ? renderApp() : renderLanding();
  bindEvents();
}

applyTheme(state.theme);
render();