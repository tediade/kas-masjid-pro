export const PERIODS = [
  { value: 'Jumat, 30 Des 2026', label: 'Kas Jumat (30 Des 2026)' },
  { value: 'Desember 2026', label: 'Bulanan — Desember 2026' },
  { value: 'Tahun 2026', label: 'Rekap Tahunan 2026' },
];

export const SCOPES = [
  { value: 'Seluruh Pos Dana', label: 'Seluruh Pos Dana' },
  { value: 'Kas Operasional', label: 'Kas Operasional' },
  { value: 'Dana Pembangunan', label: 'Dana Pembangunan' },
];

export const REPORT_SUMMARY = {
  pemasukan: '+Rp18.250.000',
  pengeluaran: '-Rp7.420.000',
  saldo: 'Rp128.450.000',
  auditNote:
    'Seluruh 38 nota transaksi bulan Desember 2026 telah cocok dengan mutasi Bank Syariah Indonesia (BSI).',
};

export const READY_REPORTS = [
  {
    id: 'jumat',
    title: 'Pengumuman Kas Jumat',
    desc: 'Format ringkas untuk mading & grup WhatsApp jamaah',
    action: 'copy',
  },
  {
    id: 'portal',
    title: 'Portal Transparansi Publik',
    desc: 'Lihat tampilan laporan yang diakses jamaah',
    action: 'portal',
  },
];
