import { generateSecurePassword } from '../components/helpers.js';
import { getBadge } from '../components/ui.js';
import { createTable } from '../components/ui-builder.js';

export function renderAdminsPage(state) {
  return `
    <div class="animate-fade-up" style="display:flex;flex-direction:column;gap:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <h1 style="font-size:1.5rem;font-weight:800;">Manajemen Admin</h1>
          <p class="stat-sub">Admin hanya dibuat oleh Super Admin. Password dikelola via Supabase Auth.</p>
        </div>
        <button class="btn btn-primary" data-action="open-add-admin"><i data-lucide="user-plus" style="width:15px;height:15px;"></i> Buat Akun Admin</button>
      </div>

      <div class="bento-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
        <div>
          <strong style="font-size:0.9rem;">Password Generator</strong>
          <div class="stat-sub">Otomatis acak: huruf kecil, huruf besar, angka & simbol. Default 6 karakter.</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <select id="pw-len" class="neo-input" style="width:auto;">
            <option value="6" selected>6 Karakter (Default)</option>
            <option value="8">8 Karakter</option>
            <option value="12">12 Karakter</option>
          </select>
          <input id="pw-output" readonly value="${generateSecurePassword(6)}" class="neo-input" style="width:140px;font-family:monospace;text-align:center;" />
          <button class="btn btn-primary btn-sm" data-action="gen-pwd">Generate</button>
          <button class="btn btn-secondary btn-sm" data-action="copy-pwd">Copy</button>
        </div>
      </div>

      <div class="bento-card">
        ${createTable(
          ['Admin', 'Role', 'Status', 'Login Terakhir'],
          state.admins.map(ad => `
            <tr>
              <td><strong>${ad.name}</strong><div class="stat-sub">${ad.email}</div></td>
              <td>${ad.role}</td>
              <td>${getBadge(ad.status)}</td>
              <td class="stat-sub">${ad.lastLogin}</td>
            </tr>
          `).join('')
        )}
      </div>
    </div>
  `;
}
