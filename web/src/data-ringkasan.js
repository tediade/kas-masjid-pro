export const RINGKASAN_KPI = {
  saldo: 'Rp128.450.000',
  surplus: '+Rp10.830.000',
  surplusDetail: 'Masuk Rp18,25 Jt • Keluar Rp7,42 Jt',
  antreanCount: 3,
  antreanTotal: 'Rp24.650.000',
};

export const POS_DANA = [
  { id: 'pembangunan', label: 'Dana Pembangunan & Renovasi', amount: 'Rp56.800.000', bar: 'bg-primary', width: 'w-2/5' },
  { id: 'operasional', label: 'Kas Operasional & Utilitas', amount: 'Rp42.150.000', bar: 'bg-emerald-accent', width: 'w-1/3' },
  { id: 'santunan', label: 'Santunan Yatim & Dhuafa', amount: 'Rp19.200.000', bar: 'bg-amber-accent', width: 'w-1/6' },
  { id: 'zakat', label: 'Zakat Maal & Fitrah', amount: 'Rp10.300.000', bar: 'bg-primary-hover', width: 'w-1/12' },
];

export const KEPATUHAN_ITEMS = [
  { id: 'rekonsiliasi', label: 'Rekonsiliasi Mutasi Bank BSI', badge: '100% Cocok', variant: 'primary' },
  { id: 'nota', label: 'Kelengkapan Nota Pengeluaran', badge: '38 / 38 Nota', variant: 'primary' },
  { id: 'void', label: 'Jurnal Pembalik (Void) Bulan Ini', badge: '2 Koreksi', variant: 'secondary' },
];

export const RINGKASAN_PENGAJUAN = [
  { id: 'req-09', code: 'REQ-2612-09', title: 'Pembelian Semen & Keramik Tempat Wudhu', amount: 'Rp12.500.000', status: 'menunggu' },
  { id: 'req-08', code: 'REQ-2612-08', title: 'Santunan Pendidikan 30 Anak Yatim', amount: 'Rp7.500.000', status: 'menunggu' },
  { id: 'req-06', code: 'REQ-2612-06', title: 'Servis Berkala 8 Unit AC Ruang Utama', amount: 'Rp2.400.000', status: 'disetujui' },
];

export const RINGKASAN_STATUS_STYLES = {
  menunggu: { badge: 'bg-secondary-container text-on-secondary-container', label: 'Menunggu' },
  disetujui: { badge: 'bg-primary-container text-on-primary-container', label: 'Disetujui' },
};
