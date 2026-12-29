import { formatRp } from '../components/helpers.js';
import { getBadge } from '../components/ui.js';
import { createTable } from '../components/ui-builder.js';

export function renderKontingenPage(state) {
  return `
    <div class="animate-fade-up" style="display:flex;flex-direction:column;gap:20px;">
      <div>
        <h1 style="font-size:1.5rem;font-weight:800;">Data Kontingen</h1>
        <p class="stat-sub">Daftar kontingen, jumlah atlet, status dokumen, dan tagihan pembayaran.</p>
      </div>
      <div class="bento-card">
        ${createTable(
          ['Kontingen', 'Manager / WA', 'Atlet', 'Tagihan', 'Pembayaran'],
          state.kontingens.map(k => `
            <tr>
              <td><strong>${k.name}</strong><div class="stat-sub">${k.city}</div></td>
              <td>${k.manager}<div class="stat-sub">${k.phone}</div></td>
              <td><strong>${k.athletes}</strong></td>
              <td><strong>${formatRp(k.totalFee)}</strong></td>
              <td>${getBadge(k.paymentStatus)}</td>
            </tr>
          `).join('')
        )}
      </div>
    </div>
  `;
}
