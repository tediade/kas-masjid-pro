export const LINKS = {
  beranda: '#beranda',
  transparansi: '#transparansi',
  kegiatan: '#kegiatan',
  donasi: '/donasi',
  profil: '/profil',
  profilKontak: '/profil',
  hubungi: '/profil#hubungi',
  login: '/login-pengurus',
  dkmPersetujuan: '/dkm/persetujuan',
  donasiOnline: '/donasi',
};

export const DEFAULT_PROFILE = {
  mosqueName: 'Masjid Al-Ikhlas',
  mosqueDesc:
    "Pusat ibadah, pendidikan Al-Qur'an, dan pemberdayaan ekonomi umat yang dikelola secara profesional dan transparan oleh DKM Masjid Al-Ikhlas.",
  capacity: '850 Jamaah',
  address: 'Jl. Merdeka No. 45, Kec. Kota Baru',
  prayerTimes: {
    region: 'Kota Baru',
    subuh: '04:28',
    dzuhur: '11:55',
    ashar: '15:18',
    maghrib: '18:02',
    isya: '19:16',
  },
};

export const KAS_SUMMARY = {
  saldo: 'Rp128.450.000',
  saldoRingkas: 'Rp128,4 Jt',
  masukBulanIni: '+Rp18.250.000',
  programAktif: '3 Program',
};

export const PROGRAMS = [
  {
    id: 'renovasi',
    tag: 'Renovasi',
    tagVariant: 'primary',
    percent: 76,
    barWidth: 'w-3/4',
    title: 'Renovasi Atap & Tempat Wudhu',
    progress: 'Terkumpul Rp38.000.000 dari target Rp50.000.000',
  },
  {
    id: 'santunan',
    tag: 'Sosial',
    tagVariant: 'secondary',
    percent: 62,
    barWidth: 'w-3/5',
    title: 'Santunan Yatim & Dhuafa Bulanan',
    progress: 'Terkumpul Rp15.500.000 dari target Rp25.000.000',
  },
];

export const AGENDA = [
  {
    id: 'kajian-tafsir',
    schedule: 'Ahad • 05:30 WIB',
    variant: 'primary',
    title: "Kajian Tafsir Al-Qur'an",
    desc: 'Bersama Ust. Salman Al-Farisi di Ruang Utama Masjid. Tersedia sarapan bersama jamaah.',
  },
  {
    id: 'tpa-tahfidz',
    schedule: 'Selasa & Kamis • 16:00 WIB',
    variant: 'secondary',
    title: 'TPA & Tahfidz Anak',
    desc: 'Pembinaan baca tulis Al-Qur’an, hafalan juz 30, dan adab islami untuk usia 5–12 tahun.',
  },
  {
    id: 'jumat-berkah',
    schedule: 'Jumat • 11:30 WIB',
    variant: 'primary',
    title: 'Jumat Berkah & Laporan Kas',
    desc: 'Pembacaan laporan kas mingguan DKM sebelum khutbah dan pembagian paket makan siang.',
  },
];

export const PRAYER_COLUMNS = [
  { key: 'subuh', label: 'Subuh' },
  { key: 'dzuhur', label: 'Dzuhur' },
  { key: 'ashar', label: 'Ashar' },
  { key: 'maghrib', label: 'Maghrib' },
  { key: 'isya', label: 'Isya' },
];
