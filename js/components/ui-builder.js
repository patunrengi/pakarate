export function createStatCard({ label, value, sub, span = 3 }) {
  return `
    <div class="card col-span-${span}">
      <div class="stat-label">${label}</div>
      <div class="stat-value">${value}</div>
      <div class="stat-sub">${sub || ''}</div>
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