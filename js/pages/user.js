export function renderProfilePage(state) {
  const k = state.kontingens.find(x => x.id === state.activeKontingenId) || state.kontingens[0];
  return `
    <div class="animate-fade-up" style="max-width:680px;display:flex;flex-direction:column;gap:20px;">
      <h1 style="font-size:1.5rem;font-weight:800;">Profil Kontingen</h1>
      <form id="form-profile" class="bento-card" style="display:flex;flex-direction:column;gap:14px;">
        <div class="form-group"><label>Nama Kontingen</label><input id="prof-name" value="${k.name}" class="neo-input" /></div>
        <div class="form-group"><label>Kota / Kabupaten</label><input id="prof-city" value="${k.city}" class="neo-input" /></div>
        <div class="form-group"><label>Nama Manager</label><input id="prof-manager" value="${k.manager}" class="neo-input" /></div>
        <div class="form-group"><label>Nomor WhatsApp</label><input id="prof-phone" value="${k.phone}" class="neo-input" /></div>
        <div style="display:flex;justify-content:flex-end;"><button type="submit" class="btn btn-primary">Simpan Profil</button></div>
      </form>
    </div>
  `;
}
