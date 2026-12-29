export const ROLE_MENUS = {
  superadmin: [
    { id: 'ringkasan', label: 'Ringkasan', icon: '📊' },
    { id: 'tournaments', label: 'Manajemen Pertandingan', icon: '🏆' },
    { id: 'classes', label: 'Kelas Pertandingan', icon: '🗂️' },
    { id: 'kontingen', label: 'Data Kontingen', icon: '🏢' },
    { id: 'athletes', label: 'Data Atlet', icon: '🥋' },
    { id: 'kata-team', label: 'Tim Kata Beregu', icon: '👥' },
    { id: 'verify-doc', label: 'Verifikasi Dokumen', icon: '📄' },
    { id: 'verify-pay', label: 'Verifikasi Pembayaran', icon: '💳' },
    { id: 'bracket', label: 'Bagan Pertandingan', icon: '🌿' },
    { id: 'results', label: 'Hasil Pertandingan', icon: '🥇' },
    { id: 'standings', label: 'Klasemen Medali', icon: '📈' },
    { id: 'admins', label: 'Manajemen Admin', icon: '🔐' },
    { id: 'settings', label: 'Pengaturan Sistem', icon: '⚙️' }
  ],
  admin: [
    { id: 'ringkasan', label: 'Ringkasan', icon: '📊' },
    { id: 'kontingen', label: 'Data Kontingen', icon: '🏢' },
    { id: 'verify-doc', label: 'Verifikasi Dokumen', icon: '📄' },
    { id: 'verify-pay', label: 'Verifikasi Pembayaran', icon: '💳' },
    { id: 'audit-log', label: 'Riwayat Verifikasi', icon: '🕒' }
  ],
  user: [
    { id: 'ringkasan', label: 'Ringkasan', icon: '📊' },
    { id: 'user-profile', label: 'Profil Kontingen', icon: '🏢' },
    { id: 'user-register', label: 'Pendaftaran Atlet', icon: '➕' },
    { id: 'athletes', label: 'Data Atlet', icon: '🥋' },
    { id: 'kata-team', label: 'Tim Kata Beregu', icon: '👥' },
    { id: 'user-payment', label: 'Pembayaran', icon: '💳' }
  ]
};

export function loginAs(state, role) {
  const profiles = {
    superadmin: { name: 'Super Admin Utama', role: 'superadmin', email: 'superadmin@pakarate.id' },
    admin: { name: 'Verifikator 1', role: 'admin', email: 'admin@pakarate.id' },
    user: { name: 'Inkai Sulawesi Selatan', role: 'user', kontingenId: 'K-01', email: 'inkai@sulsel.id' }
  };
  state.currentUser = profiles[role];
  state.activeRoute = 'ringkasan';
}