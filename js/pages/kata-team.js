import { formatRupiah } from '../components/helpers.js';
import { badgeStatus } from '../components/ui.js';

export function renderKataTeamPage(state) {
  return `
    <div class="bento-grid">
      ${state.kataTeams.map(kt => `
        <div class="card col-span-6">
          <div class="card-title"><span>${kt.name}</span>${badgeStatus(kt.status)}</div>
          <p class="stat-sub" style="margin-bottom:12px;">Open Kata Beregu • ${kt.gender} • Tarif: ${formatRupiah(kt.fee)}</p>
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