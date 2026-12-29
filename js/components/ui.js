export function getBadge(status) {
  const map = {
    'Valid': 'badge-success',
    'Lunas': 'badge-success',
    'Aktif': 'badge-success',
    'Pendaftaran Dibuka': 'badge-success',
    'Menunggu': 'badge-warning',
    'Menunggu Verifikasi': 'badge-warning',
    'Draft': 'badge-neutral',
    'Belum Bayar': 'badge-neutral',
    'Selesai': 'badge-info',
    'Ditolak': 'badge-danger',
    'Nonaktif': 'badge-danger',
    'Open': 'badge-primary',
    'Festival': 'badge-neutral'
  };
  return `<span class="badge ${map[status] || 'badge-neutral'}">${status}</span>`;
}

export function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  const icon = type === 'success' ? 'check-circle-2' : type === 'error' ? 'x-circle' : type === 'warning' ? 'alert-triangle' : 'info';
  el.className = `toast ${type} animate-fade-up`;
  el.innerHTML = `<i data-lucide="${icon}" style="width:16px;height:16px;flex-shrink:0;"></i><span>${msg}</span>`;
  container.appendChild(el);
  window.lucide?.createIcons();
  setTimeout(() => el.remove(), 3500);
}

export function openModal(html, maxWidth = '640px') {
  const root = document.getElementById('modal-root');
  const content = document.getElementById('modal-content');
  if (!root || !content) return;
  content.style.maxWidth = maxWidth;
  content.innerHTML = html;
  root.classList.remove('hidden');
  window.lucide?.createIcons();
}

export function closeModal() {
  const root = document.getElementById('modal-root');
  if (root) root.classList.add('hidden');
}
