export const LPJ_STORAGE_KEY = 'kasMasjidPublishedLPJ';

export const LPJ_DEFAULTS = {
  docNo: 'LPJ/DKM/XII/2026/012',
  note: 'Alhamdulillah, seluruh pemasukan infaq dan pengeluaran operasional bulan Desember 2026 telah diaudit dan sesuai dengan mutasi rekening resmi BSI DKM Masjid Al-Ikhlas.',
  balance: 'Rp128.450.000',
  pemasukan: '+Rp18.250.000',
  pengeluaran: '-Rp7.420.000',
};

export const LPJ_PERIODS = [
  { value: 'Desember 2026', label: 'Bulanan — Desember 2026' },
  { value: 'Triwulan IV 2026', label: 'Triwulan IV (Okt–Des 2026)' },
  { value: 'Tahunan 2026', label: 'Laporan Tahunan 2026' },
];

export const LPJ_CHECKLIST = [
  'Saldo akhir cocok dengan rekening koran Bank Syariah (BSI).',
  'Seluruh pengeluaran di atas Rp1.000.000 telah disetujui Ketua DKM.',
  'Lampiran nota transaksi siap diakses publik di Transparansi Jamaah.',
];

export const LPJ_DEFAULT_ARCHIVE = [
  {
    docNo: 'LPJ/DKM/XI/2026/011',
    period: 'November 2026',
    balance: 'Rp117.620.000',
    note: 'LPJ resmi bulan November 2026 telah diaudit dan disahkan Ketua DKM.',
  },
  {
    docNo: 'LPJ/DKM/X/2026/010',
    period: 'Oktober 2026',
    balance: 'Rp108.450.000',
    note: 'LPJ resmi bulan Oktober 2026 telah diaudit dan disahkan Ketua DKM.',
  },
];

export function loadPublishedLpj() {
  try {
    const raw = localStorage.getItem(LPJ_STORAGE_KEY);
    if (!raw) return LPJ_DEFAULT_ARCHIVE;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : LPJ_DEFAULT_ARCHIVE;
  } catch {
    return LPJ_DEFAULT_ARCHIVE;
  }
}

export function savePublishedLpj(list) {
  try {
    localStorage.setItem(LPJ_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage errors in sandboxed contexts
  }
}
