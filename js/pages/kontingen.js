import { badgeStatus } from '../components/ui.js';
import { createTable } from '../components/ui-builder.js';

export function renderKontingenPage(state) {
  return `
    <div class="card">
      <div class="card-title"><span>Data Kontingen</span></div>
      ${createTable(
        ['Kontingen', 'Kota', 'Manajer', 'Telepon', 'Status Pembayaran'],
        state.kontingen.map(k => `
          <tr>
            <td><strong>${k.name}</strong></td>
            <td>${k.city}</td>
            <td>${k.manager}</td>
            <td>${k.phone}</td>
            <td>${badgeStatus(k.paymentStatus)}</td>
          </tr>
        `).join('')
      )}
    </div>
  `;
}