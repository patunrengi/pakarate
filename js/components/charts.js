export function renderProgressCard({ label, pct, color, footerItems = [] }) {
  return `
    <div style="padding:14px;border-radius:12px;background:var(--bg-input);border:1px solid var(--border-soft);display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;justify-content:space-between;font-size:0.78rem;">
        <span style="color:var(--text-muted);font-weight:600;">${label}</span>
        <strong>${pct}%</strong>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%;background:${color};"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:0.72rem;color:var(--text-muted);">
        ${footerItems.map(item => `<span>${item}</span>`).join('')}
      </div>
    </div>
  `;
}
