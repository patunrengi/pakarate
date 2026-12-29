export const MENUS = {
  super_admin: [
    { id: 'ringkasan', label: 'Ringkasan', icon: 'layout-grid' },
    { id: 'tournaments', label: 'Manajemen Pertandingan', icon: 'trophy' },
    { id: 'classes', label: 'Kelas Pertandingan', icon: 'layers' },
    { id: 'kontingen', label: 'Data Kontingen', icon: 'shield' },
    { id: 'athletes', label: 'Data Atlet', icon: 'users' },
    { id: 'kata-team', label: 'Tim Kata Beregu', icon: 'users-round' },
    { id: 'verify-docs', label: 'Verifikasi Dokumen', icon: 'file-check' },
    { id: 'verify-pay', label: 'Verifikasi Pembayaran', icon: 'wallet' },
    { id: 'bracket', label: 'Bagan Pertandingan', icon: 'git-fork' },
    { id: 'results', label: 'Hasil Pertandingan', icon: 'award' },
    { id: 'standings', label: 'Klasemen Medali', icon: 'medal' },
    { id: 'admins', label: 'Manajemen Admin', icon: 'user-cog' },
    { id: 'settings', label: 'Pengaturan Sistem', icon: 'settings' }
  ],
  admin: [
    { id: 'ringkasan', label: 'Ringkasan', icon: 'layout-grid' },
    { id: 'kontingen', label: 'Data Kontingen', icon: 'shield' },
    { id: 'verify-docs', label: 'Verifikasi Dokumen Atlet', icon: 'file-check' },
    { id: 'verify-pay', label: 'Verifikasi Pembayaran', icon: 'wallet' },
    { id: 'logs', label: 'Riwayat Verifikasi', icon: 'history' }
  ],
  kontingen: [
    { id: 'ringkasan', label: 'Ringkasan', icon: 'layout-grid' },
    { id: 'profile', label: 'Profil Kontingen', icon: 'building-2' },
    { id: 'register-athlete', label: 'Pendaftaran Atlet', icon: 'user-plus' },
    { id: 'athletes', label: 'Data Atlet', icon: 'users' },
    { id: 'kata-team', label: 'Tim Kata Beregu', icon: 'users-round' },
    { id: 'payment', label: 'Pembayaran', icon: 'credit-card' }
  ]
};

export function getRoleLabel(role) {
  if (role === 'super_admin') return 'Super Admin';
  if (role === 'admin') return 'Admin';
  if (role === 'kontingen') return 'Kontingen';
  return 'Publik';
}
