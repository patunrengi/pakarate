import { badgeStatus } from '../components/ui.js';
import { createTable } from '../components/ui-builder.js';

export function renderAdminsPage(state) {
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
      ${createTable(
        ['Nama', 'Email', 'Role', 'Status'],
        state.admins.map(a => `
          <tr>
            <td><strong>${a.name}</strong></td>
            <td>${a.email}</td>
            <td>${a.role}</td>
            <td>${badgeStatus('Valid')}</td>
          </tr>
        `).join('')
      )}
    </div>
  `;
}