export function showToast(message, type = 'success') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  root.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

export function openModal(title, bodyHtml, footerHtml = '') {
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.innerHTML = `
    <div class="modal-backdrop" id="active-modal-backdrop">
      <div class="modal-box">
        <div class="modal-header">
          <h3 style="font-size:1.1rem;font-weight:800;">${title}</h3>
          <button class="btn-icon" id="modal-close-btn" aria-label="Tutup">✕</button>
        </div>
        <div>${bodyHtml}</div>
        ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
      </div>
    </div>
  `;
  root.querySelector('#modal-close-btn').onclick = closeModal;
  root.querySelector('#active-modal-backdrop').onclick = (e) => {
    if (e.target.id === 'active-modal-backdrop') closeModal();
  };
}

export function closeModal() {
  const root = document.getElementById('modal-root');
  if (root) root.innerHTML = '';
}

export function badgeStatus(status) {
  const map = {
    'Valid': 'badge-success',
    'Lunas': 'badge-success',
    'Pendaftaran Dibuka': 'badge-success',
    'Menunggu': 'badge-warning',
    'Menunggu Verifikasi': 'badge-warning',
    'Draft': 'badge-neutral',
    'Ditolak': 'badge-danger',
    'Belum Bayar': 'badge-danger'
  };
  return `<span class="badge ${map[status] || 'badge-neutral'}">${status}</span>`;
}