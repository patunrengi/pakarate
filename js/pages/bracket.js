export function renderBracketPage(state) {
  const t = state.tournaments[0];
  const eligible = state.athletes.filter(a => {
    const k = state.kontingens.find(x => x.id === a.kontingenId);
    return a.status === 'Valid' && k && k.paymentStatus === 'Lunas';
  });

  return `
    <div class="animate-fade-up" style="display:flex;flex-direction:column;gap:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <h1 style="font-size:1.5rem;font-weight:800;">Bagan Pertandingan Otomatis</h1>
          <p class="stat-sub">Hanya atlet Valid & kontingen Lunas (${eligible.length} atlet siap bertanding).</p>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-secondary btn-sm" data-action="open-third-place">Pengaturan Juara 3</button>
          <button class="btn btn-primary btn-sm" data-action="toast-bracket">Generate Bagan</button>
        </div>
      </div>

      <div class="bento-card" style="overflow-x:auto;">
        <div style="display:flex;justify-content:space-between;font-size:0.76rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;margin-bottom:18px;">
          <span>Visualisasi Bracket — Semifinal & Final</span>
          <span style="color:var(--success);">Mode: ${t.thirdPlaceMode}</span>
        </div>
        <div class="bracket-grid">
          <div style="display:flex;flex-direction:column;gap:20px;">
            <div>
              <div class="stat-sub" style="margin-bottom:6px;">SEMIFINAL 1</div>
              <div class="bracket-match">
                <div class="bracket-slot winner"><span>${eligible[0]?.name || 'BYE'}</span><span>5</span></div>
                <div class="bracket-slot"><span>${eligible[1]?.name || 'BYE'}</span><span>2</span></div>
              </div>
            </div>
            <div>
              <div class="stat-sub" style="margin-bottom:6px;">SEMIFINAL 2</div>
              <div class="bracket-match">
                <div class="bracket-slot winner"><span>${eligible[2]?.name || 'BYE'}</span><span>4</span></div>
                <div class="bracket-slot"><span>BYE</span><span>—</span></div>
              </div>
            </div>
          </div>

          <div>
            <div class="stat-sub" style="color:var(--warning);font-weight:700;margin-bottom:6px;">FINAL PEREBUTAN EMAS</div>
            <div class="bracket-match" style="border-color:var(--primary-border);">
              <div class="bracket-slot winner"><span>${eligible[0]?.name || 'TBD'}</span><span>3</span></div>
              <div class="bracket-slot"><span>${eligible[2]?.name || 'TBD'}</span><span>1</span></div>
            </div>
          </div>

          <div class="bento-card podium-1" style="text-align:center;">
            <i data-lucide="trophy" style="width:28px;height:28px;color:var(--warning);margin:0 auto 8px;"></i>
            <div class="stat-sub" style="color:var(--warning);font-weight:700;">JUARA 1 (EMAS)</div>
            <div style="font-weight:800;font-size:1rem;margin-top:4px;">${eligible[0]?.name || 'Menunggu Hasil'}</div>
            <div class="stat-sub">${eligible[0]?.kontingen || ''}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}
