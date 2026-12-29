export function renderBracketPage(state) {
  const t = state.tournaments[0];
  const eligible = state.athletes.filter(a => {
    const k = state.kontingen.find(x => x.id === a.kontingenId);
    return a.docStatus === 'Valid' && k && k.paymentStatus === 'Lunas';
  });

  return `
    <div class="card">
      <div class="card-title">
        <span>Bagan Pertandingan Otomatis (${eligible.length} atlet siap bertanding)</span>
        <button class="btn btn-secondary btn-sm" id="btn-bracket-config">
          Mode Juara 3: ${t.thirdPlaceMode === 'shared' ? 'Juara 3 Bersama' : 'Perebutan Juara 3'}
        </button>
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