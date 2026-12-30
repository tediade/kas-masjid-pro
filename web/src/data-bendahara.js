export const BENDAHARA_USER = {
  initials: 'SY',
  name: 'Bpk. Surya',
  role: 'Bendahara Masjid',
};

export const TRANSAKSI_KPI = {
  masuk: '+Rp18.250.000',
  keluar: '-Rp7.420.000',
  pending: '3 Pengajuan',
};

export const POS_DANA = [
  'Kas Operasional',
  'Pembangunan & Renovasi',
  'Santunan Yatim',
  'Zakat Maal',
];

export const INITIAL_TRANSACTIONS = [
  {
    id: 'tx-1',
    date: '30 Des 2026',
    type: 'in',
    desc: 'Infaq Kotak Amal Jumat',
    pot: 'Kas Operasional',
    ref: 'BA-1226-04',
    amount: 4250000,
    status: 'Tercatat',
  },
  {
    id: 'tx-2',
    date: '29 Des 2026',
    type: 'out',
    desc: 'Pembelian Semen & Keramik Wudhu',
    pot: 'Pembangunan & Renovasi',
    ref: 'REQ-2612-09',
    amount: 12500000,
    status: 'Menunggu DKM',
  },
  {
    id: 'tx-3',
    date: '28 Des 2026',
    type: 'out',
    desc: 'Penggantian Lampu LED Teras',
    pot: 'Kas Operasional',
    ref: 'NOTA-2612-14',
    amount: 640000,
    status: 'Tercatat',
  },
];

const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export function todayId(date = new Date()) {
  return `${date.getDate()} ${MONTHS_ID[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatSignedAmount(type, amount) {
  return (type === 'in' ? '+Rp' : '-Rp') + amount.toLocaleString('id-ID');
}

export const STATUS_STYLES = {
  'Tercatat': 'bg-primary-container text-on-primary-container',
  'Menunggu DKM': 'bg-secondary-container text-on-secondary-container',
};
