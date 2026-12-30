export const ASSET_CATEGORIES = [
  { key: 'all', label: 'Semua' },
  { key: 'Elektronik', label: 'Elektronik & Audio' },
  { key: 'Ibadah', label: 'Perlengkapan Ibadah' },
];

export const ASSET_KPI = {
  total: '4 Jenis Aset',
  totalValue: 'Nilai estimasi Rp94.500.000',
  good: '3 Aset',
  goodDetail: 'Siap pakai untuk ibadah',
  repair: '1 Aset',
  repairDetail: 'Dijadwalkan servis berkala',
};

export const INITIAL_ASSETS = [
  { code: 'AST-001', name: 'Sistem Tata Suara & Mixer TOA', category: 'Elektronik', qty: '1 Set', good: true },
  { code: 'AST-002', name: 'AC Split Ruang Utama', category: 'Elektronik', qty: '8 Unit', good: true },
  { code: 'AST-003', name: 'Karpet Saf Turki Masjid', category: 'Ibadah', qty: '14 Roll', good: true },
  { code: 'AST-004', name: 'Genset Cadangan 15 kVA', category: 'Elektronik', qty: '1 Unit', good: false },
];

export const ASSET_NEW_CATEGORIES = ['Elektronik', 'Ibadah'];
