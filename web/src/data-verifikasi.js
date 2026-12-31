export const INITIAL_QUEUE = [
  {
    id: 'INV-20261230-045',
    donor: 'Hamba Allah (Siti R.)',
    program: 'Pembangunan Masjid',
    amt: 500000,
    bankAmt: 500000,
    time: '30 Des 2026, 08:42 WIB',
    bankTime: '30 Des 2026, 08:43 WIB',
    bankRef: 'TRSF E-BANKING CR / SITI R',
    matched: true,
    status: 'pending',
  },
  {
    id: 'INV-20261230-044',
    donor: 'Bpk. Hendra Wijaya',
    program: 'Infaq Jumat',
    amt: 250000,
    bankAmt: 250000,
    time: '30 Des 2026, 08:15 WIB',
    bankTime: '30 Des 2026, 08:16 WIB',
    bankRef: 'QRIS SETTLEMENT / HENDRA W',
    matched: true,
    status: 'pending',
  },
  {
    id: 'INV-20261230-043',
    donor: 'Ibu Ratna Dewi',
    program: 'Anak Yatim & Sosial',
    amt: 1000000,
    bankAmt: 100000,
    time: '29 Des 2026, 21:10 WIB',
    bankTime: '29 Des 2026, 21:12 WIB',
    bankRef: 'BI-FAST CR / RATNA D (Selisih)',
    matched: false,
    status: 'pending',
  },
  {
    id: 'INV-20261230-041',
    donor: 'Hamba Allah',
    program: 'Zakat & Qurban',
    amt: 2500000,
    bankAmt: 2500000,
    time: '29 Des 2026, 19:05 WIB',
    bankTime: '29 Des 2026, 19:06 WIB',
    bankRef: 'TRSF SYARIAH CR / M. RIZKI',
    matched: true,
    status: 'pending',
  },
];

export const BANK_ACCOUNT_LABEL = 'Rek. BSI 7123-4567-89';

export function formatRpVerifikasi(num) {
  return 'Rp' + Number(num || 0).toLocaleString('id-ID');
}
