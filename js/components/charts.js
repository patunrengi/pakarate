export function renderBarChart(items = []) {
  const max = Math.max(1, ...items.map(i => i.value));
  return `
    <div style="display:flex;flex-direction:column;gap:10px;">
      ${items.map(item => {
        const pct = Math.round((item.value / max) * 100);
        return `
          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:4px;">
              <span>${item.label}</span>
              <strong>${item.value}</strong>
            </div>
            <div style="height:8px;border-radius:999px;background:var(--bg-input);overflow:hidden;">
              <div style="height:100%;width:${pct}%;background:${item.color || 'var(--primary)'};border-radius:999px;transition:width .35s ease;"></div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}