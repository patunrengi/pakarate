import { maskNIK, calcAge, filterEligibleClasses } from '../components/helpers.js';
import { getBadge } from '../components/ui.js';
import { createTable } from '../components/ui-builder.js';

export function renderAthletesPage(state) {
  const list = state.role === 'kontingen'
    ? state.athletes.filter(a => a.kontingenId === state.activeKontingenId)
    : state.athletes;
  const refDate = state.tournaments[0].startDate;

  return `
    <div class="animate-fade-up" style="display:flex;flex-direction:column;gap:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <h1 style="font-size:1.5rem;font-weight:800;">Data Atlet</h1>
          <p class="stat-sub">Setiap perubahan data atau dokumen otomatis mengembalikan status verifikasi menjadi Menunggu.</p>
        </div>
        <button class="btn btn-primary" data-nav="register-athlete"><i data-lucide="user-plus" style="width:15px;height:15px;"></i> Tambah Atlet</button>
      </div>
      <div class="bento-card">
        ${createTable(
          ['Nama Atlet', 'NIK (Masked)', 'Usia / BB', 'Kontingen', 'Kelas', 'Status', 'Aksi'],
          list.map(a => `
            <tr>
              <td><strong>${a.name}</strong><div class="stat-sub">${a.gender}</div></td>
              <td style="font-family:monospace;font-size:0.78rem;">${maskNIK(a.nik)}</td>
              <td>${calcAge(a.dob, refDate)} th / ${a.weight} kg</td>
              <td>${a.kontingen}</td>
              <td style="font-size:0.78rem;">${a.classes.join(', ')}</td>
              <td>${getBadge(a.status)}</td>
              <td><button class="btn btn-secondary btn-sm" data-action="edit-athlete-warn" data-name="${a.name}">Edit</button></td>
            </tr>
          `).join('')
        )}
      </div>
    </div>
  `;
}

export function renderRegisterAthletePage(state) {
  const refDate = state.tournaments[0].startDate;
  const initialEligible = filterEligibleClasses(state.classes, { dob: '2009-05-10', gender: 'Putra', weight: 49 }, refDate);

  return `
    <div class="animate-fade-up" style="max-width:860px;display:flex;flex-direction:column;gap:20px;">
      <div>
        <h1 style="font-size:1.5rem;font-weight:800;">Pendaftaran Atlet</h1>
        <p class="stat-sub">Validasi NIK 16 digit & penyaringan kelas otomatis berdasarkan usia, gender, dan berat badan.</p>
      </div>
      <form id="form-register-athlete" class="bento-card" style="display:flex;flex-direction:column;gap:18px;">
        <div class="form-grid">
          <div class="form-group" style="grid-column:span 2;">
            <label>Nama Lengkap Atlet</label>
            <input required id="reg-name" class="neo-input" placeholder="Sesuai Akte Kelahiran / KTP" />
          </div>
          <div class="form-group">
            <label>NIK (Tepat 16 Digit Angka)</label>
            <input required id="reg-nik" maxlength="16" pattern="\d{16}" class="neo-input" style="font-family:monospace;" placeholder="731301XXXXXXXXXX" />
          </div>
          <div class="form-group">
            <label>Tanggal Lahir</label>
            <input required id="reg-dob" type="date" value="2009-05-10" class="neo-input" />
          </div>
          <div class="form-group">
            <label>Gender</label>
            <select id="reg-gender" class="neo-input"><option>Putra</option><option>Putri</option></select>
          </div>
          <div class="form-group">
            <label>Berat Badan (kg) — Wajib untuk Kumite</label>
            <input required id="reg-weight" type="number" step="0.1" value="49" class="neo-input" />
          </div>
        </div>

        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px;">
            <strong style="font-size:0.86rem;">Kelas yang Memenuhi Syarat (Otomatis)</strong>
            <span class="badge badge-warning">Maks: 1 Open Kata, 1 Open Kumite, 1 Fest Kata, 1 Fest Kumite</span>
          </div>
          <div id="eligible-classes-box" class="form-grid">
            ${renderEligibleCheckboxes(initialEligible)}
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:10px;border-top:1px solid var(--border-soft);padding-top:14px;">
          <button type="button" class="btn btn-secondary" data-nav="athletes">Batal</button>
          <button type="submit" class="btn btn-primary">Simpan Pendaftaran</button>
        </div>
      </form>
    </div>
  `;
}

export function renderEligibleCheckboxes(classes) {
  if (!classes.length) {
    return `<div class="stat-sub" style="padding:12px;">Tidak ada kelas yang cocok dengan kombinasi usia, gender, dan berat badan ini.</div>`;
  }
  return classes.map(c => `
    <label style="display:flex;align-items:flex-start;gap:10px;padding:12px;border-radius:12px;background:var(--bg-input);border:1px solid var(--border-soft);cursor:pointer;">
      <input type="checkbox" name="reg-class" value="${c.name}" style="margin-top:3px;accent-color:var(--primary);" />
      <div style="font-size:0.78rem;">
        <strong>${c.name}</strong>
        <div class="stat-sub">${c.type} • ${c.category} • ${c.minAge}–${c.maxAge} th</div>
      </div>
    </label>
  `).join('');
}
