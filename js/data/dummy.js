export const initialState = {
  theme: localStorage.getItem('pakarate_theme') || 'dark',
  currentUser: null, // null = Landing Page publik
  activeRoute: 'ringkasan',
  tournaments: [
    {
      id: 'T-001',
      name: 'Kejurnas Karate PAKARATE Open 2027',
      description: 'Kejuaraan nasional karate terbuka kategori Open & Festival.',
      startDate: '2027-02-20',
      endDate: '2027-02-22',
      regDeadline: '2027-02-10',
      location: 'GOR Sudiang, Makassar',
      status: 'Pendaftaran Dibuka',
      feeKontingen: 250000,
      feeOpen: 300000,
      feeFestival: 250000,
      feeTeam: 450000,
      bankName: 'Bank Mandiri',
      accountNumber: '152-00-1982736-4',
      accountHolder: 'Panitia Pelaksana PAKARATE',
      contactName: 'Rendra Saputra',
      whatsapp: '6281234567890',
      thirdPlaceMode: 'shared' // 'shared' | 'playoff'
    }
  ],
  classes: [
    { id: 'C-1', tournamentId: 'T-001', name: 'Open Kata Perorangan Pemula Putra', type: 'Open', kind: 'Kata Perorangan', ageGroup: 'Pemula', gender: 'Putra', minAge: 10, maxAge: 13, minWeight: 0, maxWeight: 999, note: 'Wajib sabuk minimal hijau' },
    { id: 'C-2', tournamentId: 'T-001', name: 'Open Kumite -45kg Pemula Putra', type: 'Open', kind: 'Kumite Perorangan', ageGroup: 'Pemula', gender: 'Putra', minAge: 10, maxAge: 13, minWeight: 35, maxWeight: 45, note: 'Timbang badan H-1' },
    { id: 'C-3', tournamentId: 'T-001', name: 'Festival Kata Perorangan Pra-Pemula Putri', type: 'Festival', kind: 'Kata Perorangan', ageGroup: 'Pra-Pemula', gender: 'Putri', minAge: 8, maxAge: 11, minWeight: 0, maxWeight: 999, note: 'Sistem gugur mini' },
    { id: 'C-4', tournamentId: 'T-001', name: 'Open Kata Beregu Pemula Putra', type: 'Open', kind: 'Kata Beregu', ageGroup: 'Pemula', gender: 'Putra', minAge: 10, maxAge: 13, minWeight: 0, maxWeight: 999, note: 'Tepat 3 atlet satu kontingen' },
    { id: 'C-5', tournamentId: 'T-001', name: 'Open Kumite -55kg Kadet Putra', type: 'Open', kind: 'Kumite Perorangan', ageGroup: 'Kadet', gender: 'Putra', minAge: 14, maxAge: 16, minWeight: 46, maxWeight: 55, note: 'Timbang badan resmi' },
    { id: 'C-6', tournamentId: 'T-001', name: 'Festival Kumite -40kg Pemula Putri', type: 'Festival', kind: 'Kumite Perorangan', ageGroup: 'Pemula', gender: 'Putri', minAge: 10, maxAge: 13, minWeight: 30, maxWeight: 40, note: 'Perlindungan lengkap' }
  ],
  kontingen: [
    { id: 'K-01', name: 'Inkai Sulawesi Selatan', city: 'Makassar', manager: 'Budi Santoso', phone: '081244556677', paymentStatus: 'Lunas', proofName: 'bukti-inkai-sulsel.jpg', paymentNote: 'Transfer sesuai tagihan' },
    { id: 'K-02', name: 'Lemkari Wajo', city: 'Sengkang', manager: 'Andi Rahmat', phone: '081355667788', paymentStatus: 'Menunggu Verifikasi', proofName: 'tf-lemkari-wajo.pdf', paymentNote: '' },
    { id: 'K-03', name: 'Forki Gowa Dojo', city: 'Sungguminasa', manager: 'Siti Aminah', phone: '085299887766', paymentStatus: 'Belum Bayar', proofName: '', paymentNote: '' }
  ],
  athletes: [
    { id: 'A-101', tournamentId: 'T-001', kontingenId: 'K-01', name: 'Muhammad Rizky', nik: '7371011205140001', dob: '2014-05-12', gender: 'Putra', weight: 42, docName: 'kk-rizky.pdf', docStatus: 'Valid', docNote: 'Sesuai', classes: ['C-1', 'C-2'] },
    { id: 'A-102', tournamentId: 'T-001', kontingenId: 'K-01', name: 'Fajar Pratama', nik: '7371010408140002', dob: '2014-08-04', gender: 'Putra', weight: 41, docName: 'akte-fajar.jpg', docStatus: 'Valid', docNote: 'Sesuai', classes: ['C-1'] },
    { id: 'A-103', tournamentId: 'T-001', kontingenId: 'K-01', name: 'Dimas Arya', nik: '7371012110140003', dob: '2014-10-21', gender: 'Putra', weight: 44, docName: 'akte-dimas.png', docStatus: 'Valid', docNote: 'Sesuai', classes: ['C-2'] },
    { id: 'A-104', tournamentId: 'T-001', kontingenId: 'K-02', name: 'Andi Saputra', nik: '7313011503120004', dob: '2012-03-15', gender: 'Putra', weight: 52, docName: 'kk-andi.pdf', docStatus: 'Menunggu', docNote: '', classes: ['C-5'] },
    { id: 'A-105', tournamentId: 'T-001', kontingenId: 'K-03', name: 'Nadia Putri', nik: '7306010907170005', dob: '2017-07-09', gender: 'Putri', weight: 32, docName: 'akte-nadia.jpg', docStatus: 'Valid', docNote: 'Sesuai', classes: ['C-3'] }
  ],
  kataTeams: [
    { id: 'KT-01', kontingenId: 'K-01', classId: 'C-4', name: 'Inkai Sulsel Alpha', gender: 'Putra', memberIds: ['A-101', 'A-102', 'A-103'], fee: 450000, status: 'Valid' }
  ],
  results: [
    { id: 'R-01', classId: 'C-1', gold: 'K-01', silver: 'K-02', bronze1: 'K-03', bronze2: 'K-02', date: '2026-12-28' },
    { id: 'R-02', classId: 'C-2', gold: 'K-01', silver: 'K-03', bronze1: 'K-02', bronze2: '', date: '2026-12-28' }
  ],
  admins: [
    { id: 'ADM-1', name: 'Super Admin Utama', email: 'superadmin@pakarate.id', role: 'superadmin', active: true },
    { id: 'ADM-2', name: 'Verifikator 1', email: 'admin@pakarate.id', role: 'admin', active: true }
  ],
  auditLogs: [
    { id: 'L-1', action: 'Dokumen Muhammad Rizky divalidasi', actor: 'Verifikator 1', time: '10 menit lalu' },
    { id: 'L-2', action: 'Pembayaran Inkai Sulawesi Selatan ditandai Lunas', actor: 'Super Admin Utama', time: '1 jam lalu' }
  ]
};