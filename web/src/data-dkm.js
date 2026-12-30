export const DKM_USER = {
  initials: 'AD',
  name: 'H. Ahmad Dahlan',
  role: 'Ketua DKM / Verifikator',
  roleBadge: 'Ketua DKM',
  ip: '182.253.88.41',
};

export const INITIAL_REQUESTS = [
  {
    id: 1,
    code: 'REQ-2612-09',
    date: '30 Des 2026',
    title: 'Pelunasan Karpet Saf Utama (20 Roll)',
    shortTitle: 'Pelunasan Karpet Saf Utama',
    pos: 'Dana Pembangunan • Nota Terlampir',
    requester: 'Bpk. Surya (Bendahara)',
    amount: 14500000,
    notaRef: 'Faktur Toko Karpet Al-Madinah #INV-9921',
    status: 'menunggu',
  },
  {
    id: 2,
    code: 'REQ-2612-08',
    date: '29 Des 2026',
    title: 'Perbaikan Sound System & Mixer Mimbar',
    shortTitle: 'Perbaikan Sound System & Mixer',
    pos: 'Kas Operasional • Nota Terlampir',
    requester: 'Bpk. Surya (Bendahara)',
    amount: 3850000,
    notaRef: 'Kwitansi Audio Pro Jaya #AUD-442',
    status: 'menunggu',
  },
  {
    id: 3,
    code: 'REQ-2612-07',
    date: '28 Des 2026',
    title: 'Santunan Bulanan 35 Anak Yatim',
    shortTitle: 'Santunan Bulanan 35 Anak Yatim',
    pos: 'Dana Sosial / Yatim • Daftar Penerima',
    requester: 'Bpk. Surya (Bendahara)',
    amount: 6300000,
    notaRef: 'Lampiran Rekap Penerima Yatim #YTM-1226',
    status: 'menunggu',
  },
];

export const INITIAL_AUDITS = [
  {
    id: 'seed-1',
    time: '30 Des 2026, 09:04',
    actor: 'Bpk. Surya (Bendahara)',
    type: 'create',
    badge: 'Dibuat',
    detail: 'Mengajukan REQ-2612-09 (Karpet Saf Utama Rp14.500.000)',
    ip: '103.145.22.18',
  },
  {
    id: 'seed-2',
    time: '29 Des 2026, 16:42',
    actor: 'H. Ahmad Dahlan (Ketua DKM)',
    type: 'approve',
    badge: 'Disetujui',
    detail: 'Menyetujui REQ-2612-06 (Material Baja Ringan Rp8.750.000)',
    ip: '182.253.88.41',
  },
  {
    id: 'seed-3',
    time: '27 Des 2026, 11:15',
    actor: 'Bpk. Surya (Bendahara)',
    type: 'void',
    badge: 'Jurnal Void',
    detail: 'Koreksi duplikat input INV-2612-03 via jurnal pembalik',
    ip: '103.145.22.18',
  },
];

export const AUDIT_BASE_COUNT = 142;
export const APPROVED_BASE_COUNT = 14;

export const AUDIT_BADGE_STYLES = {
  approve: 'bg-primary-container text-on-primary-container',
  create: 'bg-secondary-container text-on-secondary-container',
  void: 'bg-danger-container text-on-danger-container',
};

export const AUDIT_FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'approve', label: 'Disetujui' },
  { key: 'create', label: 'Dibuat' },
  { key: 'void', label: 'Jurnal Void' },
];

const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export function formatRupiah(amount) {
  return 'Rp' + amount.toLocaleString('id-ID');
}

export function nowStamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getDate()} ${MONTHS_ID[date.getMonth()]} ${date.getFullYear()}, ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
