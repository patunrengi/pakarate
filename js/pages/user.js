import { badgeStatus } from '../components/ui.js';

export function renderUserProfilePage(state) {
  const k = state.kontingen.find(x => x.id === state.currentUser.kontingenId) || state.kontingen[0];
  return `
    <div class="card">
      <div class="card-title"><span>Profil Kontingen</span>${badgeStatus(k.paymentStatus)}</div>
      <div class="form-grid">
        <div class="form-group"><label>Nama Kontingen</label><input class="form-control" value="${k.name}" readonly /></div>
        <div class="form-group"><label>Kota / Kabupaten</label><input class="form-control" value="${k.city}" readonly /></div>
        <div class="form-group"><label>Manajer</label><input class="form-control" value="${k.manager}" readonly /></div>
        <div class="form-group"><label>No. Telepon</label><input class="form-control" value="${k.phone}" readonly /></div>
      </div>
    </div>
  `;
}