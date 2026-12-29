export function createStatCard({ label, value, sub, icon, span = 3, accent = false }) {
  return `
    <div class="bento-card col-span-${span}" style="${accent ? 'border-color:var(--primary-border);background:linear-gradient(145deg, var(--primary-soft), var(--bg-surface-solid));' : ''}display:flex;flex-direction:column;justify-content:space-between;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="stat-label">${label}</span>
        ${icon ? `<i data-lucide="${icon}" style="width:16px;height:16px;color:${accent ? 'var(--primary)' : 'var(--text-muted)'};"></i>` : ''}
      </div>
      <div>
        <div class="stat-value">${value}</div>
        <div class="stat-sub">${sub || ''}</div>
      </div>
    </div>
  `;
}

export function createTable(headers, rowsHtml, emptyText = 'Belum ada data.') {
  return `
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${rowsHtml || `<tr><td colspan="${headers.length}" style="text-align:center;color:var(--text-muted);padding:24px;">${emptyText}</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}
