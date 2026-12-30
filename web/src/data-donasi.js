export const DONASI_PROGRAMS = [
  { id: 'Infaq Jumat', label: 'Infaq Jumat', icon: 'sparkles', iconClass: 'text-primary' },
  { id: 'Pembangunan Masjid', label: 'Pembangunan', icon: 'building-2', iconClass: 'text-secondary' },
  { id: 'Anak Yatim & Sosial', label: 'Anak Yatim', icon: 'heart', iconClass: 'text-primary' },
  { id: 'Zakat & Qurban', label: 'Zakat / Qurban', icon: 'coins', iconClass: 'text-primary' },
];

export const DONASI_AMOUNTS = [
  { value: 20000, label: 'Rp20rb' },
  { value: 50000, label: 'Rp50rb' },
  { value: 100000, label: 'Rp100rb' },
];

export const DONASI_DEFAULTS = {
  program: 'Infaq Jumat',
  amount: 100000,
  donorName: 'Ahmad Fauzi',
  donorContact: '0812-3456-7890',
  anonymousName: 'Hamba Allah',
};

export const TRACKER_DEFAULT_CODE = 'INV-20261230-042';

export const TRACKER_STEPS = [
  { title: 'Menunggu Verifikasi', detail: 'Bukti transfer diterima • 09:10 WIB' },
  { title: 'Terkonfirmasi Bendahara', detail: 'Cocok dengan mutasi BSI • 09:14 WIB' },
  { title: 'Masuk Kas Masjid', detail: 'Tercatat di buku kas publik • 09:15 WIB', active: true },
];

export const BANK_ACCOUNT = {
  bank: 'Bank Syariah Indonesia (BSI)',
  number: '7123-4567-89',
  numberRaw: '7123456789',
  holder: 'a.n. DKM Masjid Al-Ikhlas',
};

export function formatRp(num) {
  return 'Rp' + Number(num || 0).toLocaleString('id-ID');
}
