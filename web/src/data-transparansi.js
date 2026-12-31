export const CHART_DATA = {
  bulanan: [
    { label: 'Jul', full: 'Juli 2026', in: 29400000, out: 18200000 },
    { label: 'Agt', full: 'Agustus 2026', in: 33100000, out: 22400000 },
    { label: 'Sep', full: 'September 2026', in: 27800000, out: 16900000 },
    { label: 'Okt', full: 'Oktober 2026', in: 35600000, out: 19800000 },
    { label: 'Nov', full: 'November 2026', in: 31200000, out: 24100000 },
    { label: 'Des', full: 'Desember 2026', in: 38450000, out: 21320000 },
  ],
  tahunan: [
    { label: '2021', full: 'Tahun 2021', in: 245000000, out: 198000000 },
    { label: '2022', full: 'Tahun 2022', in: 289000000, out: 215000000 },
    { label: '2023', full: 'Tahun 2023', in: 342000000, out: 264000000 },
    { label: '2024', full: 'Tahun 2024', in: 398000000, out: 291000000 },
    { label: '2025', full: 'Tahun 2025', in: 421000000, out: 318000000 },
    { label: '2026', full: 'Tahun 2026', in: 468500000, out: 340050000 },
  ],
};

export const POS_DANA_HERO = [
  { label: 'Kas Operasional', amount: 'Rp42.850.000' },
  { label: 'Dana Pembangunan', amount: 'Rp54.200.000' },
  { label: 'Sosial / Yatim', amount: 'Rp19.900.000' },
  { label: 'Zakat & Qurban', amount: 'Rp11.500.000' },
];

export const PROGRAMS = [
  { id: 'atap', title: 'Renovasi Atap & Plafon', detail: 'Terkumpul Rp108.400.000 dari Rp150.000.000', percent: 72, tone: 'amber' },
  { id: 'karpet', title: 'Pembelian Karpet Saf Utama', detail: 'Terkumpul Rp34.000.000 dari Rp40.000.000', percent: 85, tone: 'primary' },
  { id: 'yatim', title: 'Santunan Yatim Ramadhan', detail: 'Terkumpul Rp23.000.000 dari Rp50.000.000', percent: 46, tone: 'amber' },
];

export const MUTASI_DATA = [
  {
    id: 'm-1',
    type: 'in',
    title: 'Infaq Kotak Amal Jumat',
    meta: '26 Des 2026 • Kas Operasional',
    amount: '+Rp4.250.000',
    notaDate: '26 Des 2026',
    notaAmount: '+Rp4.250.000',
    notaRef: 'Berita Acara Penghitungan Kotak Amal #BA-1226',
  },
  {
    id: 'm-2',
    type: 'out',
    title: 'Material Baja Ringan Atap',
    meta: '24 Des 2026 • Pembangunan',
    amount: '-Rp8.750.000',
    notaDate: '24 Des 2026',
    notaAmount: '-Rp8.750.000',
    notaRef: 'Faktur Toko Besi Berkah #INV-8841 (Disetujui Ketua DKM)',
  },
  {
    id: 'm-3',
    type: 'in',
    title: 'Donasi QRIS — Hamba Allah',
    meta: '23 Des 2026 • Pembangunan',
    amount: '+Rp1.500.000',
    notaDate: '23 Des 2026',
    notaAmount: '+Rp1.500.000',
    notaRef: 'Mutasi QRIS Bank Syariah #QR-90421',
  },
  {
    id: 'm-4',
    type: 'out',
    title: 'Tagihan Listrik & PDAM',
    meta: '20 Des 2026 • Kas Operasional',
    amount: '-Rp1.180.000',
    notaDate: '20 Des 2026',
    notaAmount: '-Rp1.180.000',
    notaRef: 'Struk Pembayaran PLN & PDAM #PLN-202612',
  },
];

export const MUTASI_FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'in', label: 'Masuk' },
  { key: 'out', label: 'Keluar' },
];

export const STATIC_REPORTS = [
  {
    id: 'lpj-bulanan',
    title: 'LPJ Bulanan Des 2026',
    meta: 'PDF Siap Cetak A4 • 420 KB',
    tone: 'primary',
    icon: 'file-text',
    toast: 'Menyiapkan LPJ Bulanan Desember 2026 (PDF)...',
  },
  {
    id: 'lpj-jumat',
    title: 'Laporan Kas Jumat',
    meta: '26 Des 2026 • Siap Tempel Mading',
    tone: 'secondary',
    icon: 'file-spreadsheet',
    toast: 'Menyiapkan Laporan Kas Jumat 26 Des 2026 (PDF)...',
  },
];

export const LPJ_STORAGE = 'kasMasjidPublishedLPJ';

export function loadPortalLpj() {
  try {
    const raw = localStorage.getItem(LPJ_STORAGE);
    if (!raw) return [];
    const items = JSON.parse(raw);
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
}

export function formatRp(num) {
  return 'Rp' + Number(num || 0).toLocaleString('id-ID');
}
