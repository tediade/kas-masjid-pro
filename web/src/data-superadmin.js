export const STORAGE_KEY = 'kasMasjidProfilConfig';

export const SUPER_ADMIN_USER = {
  initials: 'SA',
  name: 'Ust. Farhan',
  role: 'Super Admin',
};

export const RBAC_ROLES = [
  'Ketua DKM / Verifikator',
  'Bendahara',
  'Sekretaris Umum',
  'Super Admin',
];

export const RBAC_STATUSES = ['Aktif', 'Nonaktif'];

export const BACKUP_SCHEDULES = [
  { value: 'Harian 02:00', label: 'Harian — Pukul 02:00 WIB' },
  { value: 'Harian 00:00', label: 'Harian — Pukul 00:00 WIB' },
  { value: 'Mingguan Ahad', label: 'Mingguan — Setiap Ahad 02:00 WIB' },
];

export const BOARD_POSITIONS = [
  { key: 'ketua', photo: '/images/pengurus-ketua.png', position: 'Posisi Bagan 1 (Puncak)', tone: 'primary', alt: 'Foto Ketua DKM' },
  { key: 'sekretaris', photo: '/images/pengurus-sekretaris.png', position: 'Posisi Bagan 2 (Kiri)', tone: 'muted', alt: 'Foto Sekretaris Umum' },
  { key: 'bendahara', photo: '/images/pengurus-bendahara.png', position: 'Posisi Bagan 3 (Tengah)', tone: 'primary', alt: 'Foto Bendahara' },
  { key: 'dakwah', photo: '/images/pengurus-dakwah.png', position: 'Posisi Bagan 4 (Kanan)', tone: 'secondary', alt: 'Foto Dakwah & Sosial' },
];

export const DEFAULT_CONFIG = {
  mosqueName: 'Masjid Al-Ikhlas Kota Baru',
  badgeText: 'Profil Resmi Masjid • Berdiri Sejak 1998',
  mosqueDesc: 'Pusat ibadah, pendidikan Al-Qur\'an, dan pemberdayaan ekonomi umat yang dikelola secara amanah, profesional, dan terbuka oleh Dewan Kemakmuran Masjid (DKM) Al-Ikhlas.',
  vision: 'Menjadikan Masjid Al-Ikhlas sebagai pusat peribadatan yang nyaman, pusat kajian ilmu yang ramah keluarga, serta teladan pengelolaan dana umat yang transparan.',
  missions: [
    'Pelaporan kas masjid secara real-time dengan bukti nota yang dapat diakses publik.',
    'Pembinaan TPA anak, kajian rutin pekanan, dan layanan konsultasi syariah.',
    'Penyaluran zakat, infaq, sedekah, dan santunan yatim dhuafa tepat sasaran.',
  ],
  capacity: '850 Jamaah',
  officeHours: '08:00 – 17:00 WIB',
  address: 'Jl. Merdeka No. 45, Kel. Sukamaju, Kec. Kota Baru 16110',
  whatsapp: '+62 812-8840-2026',
  email: 'sekretariat@masjidalikhlas.or.id',
  approvalLimit: '1000000',
  bankName: 'BSI',
  bankNumber: '7123-4567-89',
  bankHolder: 'a.n. DKM Masjid Al-Ikhlas',
  qrisNmid: 'ID1026000481920',
  qrisActive: true,
  prayerTimes: {
    region: 'Wilayah Kota Baru & Sekitarnya',
    subuh: '04:28 WIB',
    dzuhur: '11:55 WIB',
    ashar: '15:18 WIB',
    maghrib: '18:02 WIB',
    isya: '19:16 WIB',
  },
  facilities: [
    'Ruang Utama Ber-AC',
    'Wudhu Ramah Lansia',
    'Perpustakaan & TPA',
    'Parkir Mobil & Motor',
    'Layanan Ambulans Gratis',
    'Aula Kajian & Akad',
  ],
  boardPeriod: 'Periode 2024–2027',
  board: {
    ketua: { role: 'Ketua DKM', name: 'H. Ahmad Fauzi', desc: 'Penanggung jawab & otorisasi utama', photo: '/images/pengurus-ketua.png' },
    sekretaris: { role: 'Sekretaris Umum', name: 'Ust. Ridwan Hakim', desc: 'Administrasi & perizinan fasilitas', photo: '/images/pengurus-sekretaris.png' },
    bendahara: { role: 'Bendahara', name: 'H. Hendra Wijaya', desc: 'Pembukuan & verifikasi infaq', photo: '/images/pengurus-bendahara.png' },
    dakwah: { role: 'Dakwah & Sosial', name: 'Ust. Salman Al-Farisi', desc: 'Kajian rutin & santunan yatim', photo: '/images/pengurus-dakwah.png' },
  },
  notifications: {
    donatur: true,
    dkm: true,
    jumat: true,
  },
  backupSchedule: 'Harian 02:00',
  rbacAccounts: [
    { name: 'H. Ahmad Dahlan', role: 'Ketua DKM / Verifikator', phone: '0811-2233-4455', status: 'Aktif' },
    { name: 'Bpk. Surya', role: 'Bendahara', phone: '0813-9876-5432', status: 'Aktif' },
  ],
};

export function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const saved = JSON.parse(raw);
    return {
      ...DEFAULT_CONFIG,
      ...saved,
      prayerTimes: { ...DEFAULT_CONFIG.prayerTimes, ...(saved.prayerTimes || {}) },
      board: {
        ...DEFAULT_CONFIG.board,
        ...Object.fromEntries(
          Object.entries(saved.board || {}).map(([k, v]) => [k, { ...DEFAULT_CONFIG.board[k], ...v }]),
        ),
      },
      notifications: { ...DEFAULT_CONFIG.notifications, ...(saved.notifications || {}) },
      missions: Array.isArray(saved.missions) && saved.missions.length === 3 ? saved.missions : DEFAULT_CONFIG.missions,
      facilities: Array.isArray(saved.facilities) && saved.facilities.length === 6 ? saved.facilities : DEFAULT_CONFIG.facilities,
      rbacAccounts: Array.isArray(saved.rbacAccounts) && saved.rbacAccounts.length ? saved.rbacAccounts : DEFAULT_CONFIG.rbacAccounts,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function saveConfig(cfg) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
  } catch {
    // Ignore storage errors in sandboxed contexts
  }
}
