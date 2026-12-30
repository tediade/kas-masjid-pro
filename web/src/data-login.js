export const LOGIN_ROLES = [
  { key: 'bendahara', label: 'Bendahara' },
  { key: 'dkm', label: 'Ketua DKM' },
  { key: 'admin', label: 'Super Admin' },
];

export const ROLE_CONFIG = {
  bendahara: {
    email: 'bendahara@alikhlas.or.id',
    label: 'Masuk sebagai Bendahara',
    target: '/bendahara/catat-transaksi',
  },
  dkm: {
    email: 'ketua.dkm@alikhlas.or.id',
    label: 'Masuk sebagai Ketua DKM',
    target: '/dkm/persetujuan',
  },
  admin: {
    email: 'superadmin@alikhlas.or.id',
    label: 'Masuk sebagai Super Admin',
    target: '/dkm',
  },
};

export const DEFAULT_PASSWORD = 'Amanah2026!';
