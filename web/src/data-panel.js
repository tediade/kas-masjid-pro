export const WALLET_CARDS = [
  { id: 'bsi', label: 'Bank Syariah (BSI)', amount: 'Rp98.400.000', detail: 'Rek. 7123-4567-89', icon: 'building', tone: 'primary' },
  { id: 'qris', label: 'Dompet QRIS', amount: 'Rp15.800.000', detail: 'Siap settlement harian', icon: 'qr', tone: 'primary' },
  { id: 'tunai', label: 'Tunai / Brankas', amount: 'Rp14.250.000', detail: 'Kotak amal & kas kecil', icon: 'vault', tone: 'secondary' },
  { id: 'arus', label: 'Arus Kas Des 2026', amount: '+Rp38.450.000', out: '-Rp21.320.000', detail: '', icon: 'trending', tone: 'primary' },
];

export const TAGIHAN_RUTIN = [
  { id: 'honor', title: 'Honor Marbot & Imam', due: 'Jatuh tempo 31 Des 2026', amount: 4500000, amountLabel: 'Rp4.500.000' },
  { id: 'pln', title: 'Tagihan Listrik PLN', due: 'Jatuh tempo 2 Jan 2027', amount: 920000, amountLabel: 'Rp920.000' },
  { id: 'pdam', title: 'Air PDAM & Kebersihan', due: 'Jatuh tempo 5 Jan 2027', amount: 310000, amountLabel: 'Rp310.000' },
];

export const WA_REPORT_TEXT = `ASSALAMUALAIKUM WR. WB.
Laporan Ringkas Kas Masjid Al-Ikhlas (Jum, 26 Des 2026):
• Saldo Awal: Rp124.200.000
• Pemasukan Kotak Amal & QRIS: +Rp5.750.000
• Pengeluaran Operasional: -Rp1.500.000
• Saldo Akhir Terverifikasi: Rp128.450.000
Jazakumullahu khairan katsiran.`;

export const POS_DANA_OPTIONS = [
  'Kas Operasional',
  'Dana Pembangunan',
  'Dana Sosial / Yatim',
  'Zakat & Qurban',
];

export const WALLET_OPTIONS = ['Tunai / Brankas', 'Bank Syariah (BSI)', 'Dompet QRIS'];

export const TX_FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'in', label: 'Pemasukan' },
  { key: 'out', label: 'Pengeluaran' },
];

export const INITIAL_TX_HISTORY = [
  {
    id: 'h-1',
    date: '30 Des 2026',
    desc: 'Sewa Aula Kajian Keluarga',
    pos: 'Kas Operasional',
    wallet: 'Bank Syariah (BSI)',
    status: 'Tercatat • Nota Ada',
    kind: 'in',
    amount: 1250000,
  },
  {
    id: 'h-2',
    date: '29 Des 2026',
    desc: 'Perbaikan Sound System & Mixer',
    pos: 'Kas Operasional',
    wallet: 'Bank Syariah (BSI)',
    status: 'Menunggu DKM',
    kind: 'out',
    amount: 3850000,
  },
  {
    id: 'h-3',
    date: '26 Des 2026',
    desc: 'Infaq Kotak Amal Jumat',
    pos: 'Kas Operasional',
    wallet: 'Tunai / Brankas',
    status: 'Tercatat • Nota Ada',
    kind: 'in',
    amount: 4250000,
  },
];

export const INVENTARIS_RINGKAS = [
  {
    id: 'ac',
    name: 'AC Split Inverter 2 PK',
    location: 'Ruang Sholat Utama • 6 Unit',
    condition: 'Baik',
    lastCare: '12 Des 2026 (Cuci & Freon)',
    cost: 'Rp900.000',
  },
  {
    id: 'sound',
    name: 'Sound System & Mixer Mimbar',
    location: 'Mimbar & Menara • 1 Set',
    condition: 'Perlu Servis',
    lastCare: '29 Des 2026 (Diajukan ke DKM)',
    cost: 'Rp3.850.000',
  },
  {
    id: 'karpet',
    name: 'Karpet Saf Turki',
    location: 'Lantai 1 & 2 • 45 Roll',
    condition: 'Baik',
    lastCare: '18 Nov 2026 (Vakum & Parfum)',
    cost: 'Rp650.000',
  },
];
