export const AUDIT_KPI = {
  total: '142 Log',
  totalDetail: 'Sejak 01 Jan 2026',
  otorisasi: '38 Aksi',
  otorisasiDetail: 'Pengeluaran & LPJ resmi',
  void: '2 Koreksi',
  voidDetail: 'Seluruhnya terverifikasi',
};

export const AUDIT_FILTER_TYPES = [
  { key: 'all', label: 'Semua' },
  { key: 'approve', label: 'Persetujuan' },
  { key: 'verify', label: 'Verifikasi Masuk' },
  { key: 'void', label: 'Jurnal Void' },
  { key: 'system', label: 'Sistem' },
];

export const AUDIT_CATEGORY_META = {
  approve: { label: 'Persetujuan', badge: 'bg-primary-container text-on-primary-container' },
  verify: { label: 'Verifikasi Masuk', badge: 'bg-primary-container text-on-primary-container' },
  void: { label: 'Jurnal Void', badge: 'bg-danger-container text-on-danger-container' },
  system: { label: 'Sistem', badge: 'bg-surface-subtle text-on-surface-body' },
};

export const AUDIT_ENTRIES = [
  {
    id: 'log-1',
    time: '30 Des 2026, 09:12',
    actor: 'H. Ahmad Dahlan',
    type: 'approve',
    activity: 'Menyetujui REQ-2612-06 (Servis 8 AC Rp2.400.000)',
    ip: '182.253.88.41',
    hash: '#a94f21c',
  },
  {
    id: 'log-2',
    time: '29 Des 2026, 16:45',
    actor: 'Bpk. Surya (Bendahara)',
    type: 'verify',
    activity: 'Cocokkan INV-20261229-018 (Infaq Renovasi Rp2.500.000)',
    ip: '103.145.22.18',
    hash: '#8b11d0e',
  },
  {
    id: 'log-3',
    time: '27 Des 2026, 11:15',
    actor: 'Bpk. Surya (Bendahara)',
    type: 'void',
    activity: 'Koreksi duplikat input INV-2612-03 via jurnal pembalik',
    ip: '103.145.22.18',
    hash: '#4c77e90',
  },
  {
    id: 'log-4',
    time: '26 Des 2026, 02:00',
    actor: 'Sistem Otomatis',
    type: 'system',
    activity: 'Backup harian terenkripsi selesai (18,4 MB)',
    ip: '127.0.0.1',
    hash: '#f102b8a',
  },
  {
    id: 'log-5',
    time: '24 Des 2026, 14:20',
    actor: 'H. Ahmad Dahlan',
    type: 'approve',
    activity: 'Terbitkan LPJ Resmi Bulan November 2026 ke Portal Jamaah',
    ip: '182.253.88.41',
    hash: '#7d33a11',
  },
];
