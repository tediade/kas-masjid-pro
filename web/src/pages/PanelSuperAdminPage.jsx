import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  UserPlus,
  ExternalLink,
  Camera,
  Save,
  X,
  DatabaseBackup,
} from 'lucide-react';
import SuperAdminLayout from '../components/SuperAdminLayout.jsx';
import {
  RBAC_ROLES,
  RBAC_STATUSES,
  BACKUP_SCHEDULES,
  BOARD_POSITIONS,
  loadConfig,
  saveConfig,
} from '../data-superadmin.js';

const inputCls =
  'w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-md focus:border-primary focus:ring-primary';
const labelCls = 'font-label text-label-md text-on-surface';
const primaryBtn =
  'self-start px-lg py-sm rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md';

const TONE_CLASS = {
  primary: 'border-2 border-primary',
  muted: 'border border-outline-strong',
  secondary: 'border border-outline-strong',
};
const TONE_TEXT = {
  primary: 'text-primary',
  muted: 'text-on-surface-muted',
  secondary: 'text-secondary',
};

const NOTIF_ITEMS = [
  {
    key: 'donatur',
    title: 'e-Kwitansi Otomatis ke Donatur',
    desc: 'Kirim PDF & konfirmasi setelah diverifikasi bendahara.',
    msg: 'Pengaturan notifikasi donatur disimpan',
  },
  {
    key: 'dkm',
    title: 'Peringatan Persetujuan Ketua DKM',
    desc: 'Notifikasi instan saat pengeluaran melebihi batas persetujuan diajukan.',
    msg: 'Pengaturan notifikasi DKM disimpan',
  },
  {
    key: 'jumat',
    title: 'Rekap Saldo Jumat Pagi',
    desc: 'Kirim otomatis setiap Jumat pukul 06:00 WIB ke pengurus inti.',
    msg: 'Jadwal rekap Jumat pagi disimpan',
  },
];

const PRAYER_FIELDS = [
  { key: 'subuh', label: 'Subuh' },
  { key: 'dzuhur', label: 'Dzuhur' },
  { key: 'ashar', label: 'Ashar' },
  { key: 'maghrib', label: 'Maghrib' },
  { key: 'isya', label: 'Isya' },
];

export default function PanelSuperAdminPage() {
  const [cfg, setCfg] = useState(loadConfig);

  const [rbacIndex, setRbacIndex] = useState(null);
  const [rbacOpen, setRbacOpen] = useState(false);
  const [rbacForm, setRbacForm] = useState({ name: '', role: 'Bendahara', phone: '', status: 'Aktif' });

  const [lastBackup, setLastBackup] = useState('30 Des 2026, 02:00 WIB • 18,4 MB');
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const setField = (key, value) => setCfg((prev) => ({ ...prev, [key]: value }));
  const setNested = (group, key, value) =>
    setCfg((prev) => ({ ...prev, [group]: { ...prev[group], [key]: value } }));
  const setListItem = (group, index, value) =>
    setCfg((prev) => ({ ...prev, [group]: prev[group].map((v, i) => (i === index ? value : v)) }));
  const setBoardField = (key, field, value) =>
    setCfg((prev) => ({ ...prev, board: { ...prev.board, [key]: { ...prev.board[key], [field]: value } } }));

  const saveProfilConfig = (msg) => {
    saveConfig(cfg);
    showToast(msg);
  };

  const openRbacModal = (idx = null) => {
    setRbacIndex(idx);
    if (idx !== null && cfg.rbacAccounts[idx]) {
      const acc = cfg.rbacAccounts[idx];
      setRbacForm({ name: acc.name, role: acc.role, phone: acc.phone, status: acc.status });
    } else {
      setRbacForm({ name: '', role: 'Bendahara', phone: '', status: 'Aktif' });
    }
    setRbacOpen(true);
  };

  const submitRbacModal = (e) => {
    e.preventDefault();
    const entry = {
      name: rbacForm.name.trim(),
      role: rbacForm.role,
      phone: rbacForm.phone.trim(),
      status: rbacForm.status,
    };
    if (!entry.name || !entry.phone) return;
    const nextAccounts =
      rbacIndex !== null
        ? cfg.rbacAccounts.map((a, i) => (i === rbacIndex ? entry : a))
        : [...cfg.rbacAccounts, entry];
    setCfg((prev) => ({ ...prev, rbacAccounts: nextAccounts }));
    setRbacOpen(false);
    saveConfig({ ...cfg, rbacAccounts: nextAccounts });
    showToast('Akun pengurus ' + entry.name + ' berhasil disimpan');
  };

  const updateBackupSchedule = (val) => {
    setField('backupSchedule', val);
    saveConfig({ ...cfg, backupSchedule: val });
    showToast('Jadwal backup otomatis diubah ke ' + val);
  };

  const runBackup = () => {
    setLastBackup('30 Des 2026, 09:45 WIB • 18,5 MB');
    showToast('Backup database terenkripsi selesai disimpan.');
  };

  const previewBoardPhoto = (key, input) => {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setBoardField(key, 'photo', ev.target.result);
      showToast('Foto pengurus diperbarui. Klik Simpan Bagan untuk menyimpan.');
    };
    reader.readAsDataURL(file);
    input.value = '';
  };

  return (
    <SuperAdminLayout
      title="Panel Super Admin & Konfigurasi Sistem"
      subtitle="Kelola hak akses pengurus (RBAC), rekening/QRIS masjid, notifikasi WhatsApp/Email, dan backup database."
    >
      <main className="flex-1 p-page-mobile lg:p-page-desktop flex flex-col gap-2xl max-w-6xl w-full mx-auto">
        <section id="pengurus" aria-labelledby="pengurus-title" className="flex flex-col gap-md">
          <div className="flex flex-wrap items-center justify-between gap-md">
            <div>
              <h2 id="pengurus-title" className="font-headline text-headline-md text-on-surface">Manajemen Akun Pengurus (RBAC)</h2>
              <p className="font-body text-body-sm text-on-surface-muted">Atur peran Ketua DKM dan Bendahara untuk menjaga akuntabilitas dana umat.</p>
            </div>
            <button
              type="button"
              onClick={() => openRbacModal(null)}
              className="inline-flex items-center gap-sm px-lg py-sm rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change"
            >
              <UserPlus className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span>Tambah Pengurus</span>
            </button>
          </div>

          <div className="w-full overflow-x-auto bg-surface rounded-2xl border border-outline shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline bg-background">
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Nama Pengurus</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Peran (Role)</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Kontak Terdaftar</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Status</span></th>
                  <th scope="col" className="px-lg py-md text-right"><span className="font-label text-label-md text-on-surface-muted">Aksi</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {cfg.rbacAccounts.map((acc, idx) => {
                  const roleBadge = acc.role.includes('Bendahara')
                    ? 'bg-secondary-container text-on-secondary-container'
                    : 'bg-primary-container text-on-primary-container';
                  const statusBadge =
                    acc.status === 'Aktif'
                      ? 'bg-primary-container text-on-primary-container'
                      : 'bg-surface-subtle text-on-surface-muted';
                  return (
                    <tr key={idx} className="hover:bg-background transition-colors duration-state-change">
                      <td className="px-lg py-md"><span className="font-title text-title-md text-on-surface">{acc.name}</span></td>
                      <td className="px-lg py-md"><span className={`inline-flex items-center px-sm py-xs rounded-full font-label text-label-sm ${roleBadge}`}>{acc.role}</span></td>
                      <td className="px-lg py-md"><span className="font-body text-body-md text-on-surface-body tabular-nums">{acc.phone}</span></td>
                      <td className="px-lg py-md"><span className={`inline-flex items-center px-sm py-xs rounded-full font-label text-label-sm ${statusBadge}`}>{acc.status}</span></td>
                      <td className="px-lg py-md text-right">
                        <button
                          type="button"
                          onClick={() => openRbacModal(idx)}
                          className="px-md py-xs rounded-xl bg-surface border border-outline text-on-surface-body hover:bg-surface-subtle font-label text-label-sm"
                        >
                          Ubah Role
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section id="profil-qris" className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-md">
            <h2 className="font-headline text-headline-md text-on-surface">Pengaturan Profil &amp; Kontak Masjid</h2>
            <div className="flex flex-col gap-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                <div className="flex flex-col gap-xs">
                  <label htmlFor="mosque-name" className={labelCls}>Nama Masjid</label>
                  <input id="mosque-name" type="text" value={cfg.mosqueName} onChange={(e) => setField('mosqueName', e.target.value)} className={inputCls} />
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="mosque-badge" className={labelCls}>Label / Tahun Berdiri</label>
                  <input id="mosque-badge" type="text" value={cfg.badgeText} onChange={(e) => setField('badgeText', e.target.value)} className={inputCls} />
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <label htmlFor="mosque-desc" className={labelCls}>Deskripsi Singkat Masjid</label>
                <textarea id="mosque-desc" rows={2} value={cfg.mosqueDesc} onChange={(e) => setField('mosqueDesc', e.target.value)} className={inputCls} />
              </div>

              <div className="flex flex-col gap-xs">
                <label htmlFor="mosque-vision" className={labelCls}>Visi Utama DKM</label>
                <textarea id="mosque-vision" rows={2} value={cfg.vision} onChange={(e) => setField('vision', e.target.value)} className={inputCls} />
              </div>

              <div className="flex flex-col gap-xs">
                <span className={labelCls}>3 Poin Misi DKM</span>
                {cfg.missions.map((m, i) => (
                  <input
                    key={i}
                    type="text"
                    value={m}
                    aria-label={`Misi DKM ${i + 1}`}
                    onChange={(e) => setListItem('missions', i, e.target.value)}
                    className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-sm focus:border-primary focus:ring-primary"
                  />
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                <div className="flex flex-col gap-xs">
                  <label htmlFor="mosque-capacity" className={labelCls}>Kapasitas Jamaah</label>
                  <input id="mosque-capacity" type="text" value={cfg.capacity} onChange={(e) => setField('capacity', e.target.value)} className={inputCls} />
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="mosque-hours" className={labelCls}>Jam Sekretariat</label>
                  <input id="mosque-hours" type="text" value={cfg.officeHours} onChange={(e) => setField('officeHours', e.target.value)} className={`${inputCls} tabular-nums`} />
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <label htmlFor="mosque-address" className={labelCls}>Alamat Lengkap</label>
                <input id="mosque-address" type="text" value={cfg.address} onChange={(e) => setField('address', e.target.value)} className={inputCls} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                <div className="flex flex-col gap-xs">
                  <label htmlFor="mosque-wa" className={labelCls}>WhatsApp Sekretariat</label>
                  <input id="mosque-wa" type="text" value={cfg.whatsapp} onChange={(e) => setField('whatsapp', e.target.value)} className={`${inputCls} tabular-nums`} />
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="mosque-email" className={labelCls}>Email Resmi DKM</label>
                  <input id="mosque-email" type="email" value={cfg.email} onChange={(e) => setField('email', e.target.value)} className={inputCls} />
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <label htmlFor="approval-limit" className={labelCls}>Batas Pengeluaran Wajib Persetujuan DKM (Rp)</label>
                <input
                  id="approval-limit"
                  type="number"
                  value={cfg.approvalLimit}
                  onChange={(e) => setField('approvalLimit', e.target.value)}
                  className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-title text-title-md tabular-nums focus:border-primary focus:ring-primary"
                />
              </div>
            </div>
            <button type="button" onClick={() => saveProfilConfig('Seluruh teks profil, misi & kontak masjid berhasil disimpan')} className={primaryBtn}>
              Simpan Profil &amp; Kontak
            </button>
          </article>

          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col justify-between gap-md">
            <div className="flex flex-col gap-md">
              <h2 className="font-headline text-headline-md text-on-surface">Konfigurasi Rekening &amp; QRIS</h2>
              <div className="flex flex-col gap-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="bank-name" className={labelCls}>Nama Bank Syariah</label>
                    <input id="bank-name" type="text" value={cfg.bankName} onChange={(e) => setField('bankName', e.target.value)} className={inputCls} />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="bank-number" className={labelCls}>Nomor Rekening</label>
                    <input id="bank-number" type="text" value={cfg.bankNumber} onChange={(e) => setField('bankNumber', e.target.value)} className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-mono text-mono-sm tabular-nums focus:border-primary focus:ring-primary" />
                  </div>
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="bank-holder" className={labelCls}>Atas Nama Rekening</label>
                  <input id="bank-holder" type="text" value={cfg.bankHolder} onChange={(e) => setField('bankHolder', e.target.value)} className={inputCls} />
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="qris-nmid" className={labelCls}>Merchant ID QRIS (NMID)</label>
                  <input id="qris-nmid" type="text" value={cfg.qrisNmid} onChange={(e) => setField('qrisNmid', e.target.value)} className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-mono text-mono-sm focus:border-primary focus:ring-primary" />
                </div>
                <label className="bg-background rounded-xl border border-outline p-md flex items-center justify-between gap-sm cursor-pointer">
                  <span className="font-body text-body-sm text-on-surface-body">Aktifkan QRIS Statis/Dinamis di halaman donasi publik</span>
                  <input
                    id="qris-active"
                    type="checkbox"
                    checked={cfg.qrisActive}
                    onChange={(e) => {
                      setField('qrisActive', e.target.checked);
                      saveConfig({ ...cfg, qrisActive: e.target.checked });
                      showToast('Status QRIS publik diperbarui');
                    }}
                    className="rounded-sm border-outline-strong text-primary focus:ring-primary"
                  />
                </label>
              </div>
            </div>
            <button type="button" onClick={() => saveProfilConfig('Konfigurasi rekening & QRIS berhasil disimpan')} className={primaryBtn}>
              Simpan Rekening &amp; QRIS
            </button>
          </article>
        </section>

        <section id="jadwal-fasilitas" className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col justify-between gap-md">
            <div className="flex flex-col gap-md">
              <h2 className="font-headline text-headline-md text-on-surface">Pengaturan Jadwal Sholat</h2>
              <div className="flex flex-col gap-xs">
                <label htmlFor="edit-prayer-region" className={labelCls}>Wilayah Jadwal Sholat</label>
                <input id="edit-prayer-region" type="text" value={cfg.prayerTimes.region} onChange={(e) => setNested('prayerTimes', 'region', e.target.value)} className={inputCls} />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-sm">
                {PRAYER_FIELDS.map((p) => (
                  <div key={p.key} className="flex flex-col gap-xs">
                    <label htmlFor={`edit-prayer-${p.key}`} className="font-label text-label-sm text-on-surface-muted">{p.label}</label>
                    <input
                      id={`edit-prayer-${p.key}`}
                      type="text"
                      value={cfg.prayerTimes[p.key]}
                      onChange={(e) => setNested('prayerTimes', p.key, e.target.value)}
                      className={`${inputCls} tabular-nums`}
                    />
                  </div>
                ))}
              </div>
            </div>
            <button type="button" onClick={() => saveProfilConfig('Jadwal sholat masjid berhasil diperbarui')} className={primaryBtn}>
              Simpan Jadwal Sholat
            </button>
          </article>

          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col justify-between gap-md">
            <div className="flex flex-col gap-md">
              <h2 className="font-headline text-headline-md text-on-surface">Pengaturan Fasilitas Jamaah</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                {cfg.facilities.map((f, i) => (
                  <input
                    key={i}
                    id={`edit-facility-${i + 1}`}
                    type="text"
                    value={f}
                    aria-label={`Fasilitas ${i + 1}`}
                    onChange={(e) => setListItem('facilities', i, e.target.value)}
                    className={inputCls}
                  />
                ))}
              </div>
            </div>
            <button type="button" onClick={() => saveProfilConfig('Daftar fasilitas jamaah berhasil diperbarui')} className={primaryBtn}>
              Simpan Fasilitas
            </button>
          </article>
        </section>

        <section id="bagan-pengurus" aria-labelledby="bagan-title" className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-lg">
          <div className="flex flex-wrap items-center justify-between gap-md">
            <div>
              <h2 id="bagan-title" className="font-headline text-headline-md text-on-surface">Pengaturan Bagan &amp; Foto Pengurus DKM</h2>
              <p className="font-body text-body-sm text-on-surface-muted">
                Ubah foto, nama, jabatan, dan tugas pengurus yang tampil pada bagan struktur di halaman Profil Masjid.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-sm">
              <input
                type="text"
                value={cfg.boardPeriod}
                aria-label="Periode kepengurusan"
                onChange={(e) => setField('boardPeriod', e.target.value)}
                className="px-md py-xs rounded-xl border border-outline bg-background font-label text-label-sm text-on-surface focus:border-primary focus:ring-primary"
              />
              <Link
                to="/profil"
                className="inline-flex items-center gap-xs px-md py-sm rounded-xl bg-background border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-sm"
              >
                <ExternalLink className="w-3.5 h-3.5 stroke-[1.75] text-primary" aria-hidden="true" />
                <span>Lihat Halaman Profil</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            {BOARD_POSITIONS.map((pos) => {
              const person = cfg.board[pos.key];
              return (
                <div key={pos.key} className="bg-background rounded-2xl border border-outline p-lg flex flex-col gap-md">
                  <div className="flex items-center gap-md">
                    <img
                      id={`edit-${pos.key}-preview`}
                      src={person.photo}
                      alt={pos.alt}
                      className={`w-16 h-16 rounded-full object-cover shrink-0 ${TONE_CLASS[pos.tone]}`}
                    />
                    <div className="flex flex-col gap-xs min-w-0">
                      <span className={`font-label text-label-sm ${TONE_TEXT[pos.tone]}`}>{pos.position}</span>
                      <label className="inline-flex items-center gap-xs self-start px-md py-xs rounded-xl bg-surface border border-outline text-on-surface hover:bg-surface-subtle cursor-pointer font-label text-label-sm">
                        <Camera className="w-3.5 h-3.5 stroke-[1.75] text-primary" aria-hidden="true" />
                        <span>Ganti Foto</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => previewBoardPhoto(pos.key, e.target)}
                        />
                      </label>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                    <input
                      type="text"
                      value={person.role}
                      aria-label={`Jabatan ${pos.position}`}
                      onChange={(e) => setBoardField(pos.key, 'role', e.target.value)}
                      className="w-full px-md py-sm rounded-xl border border-outline bg-surface font-label text-label-md text-on-surface focus:border-primary focus:ring-primary"
                    />
                    <input
                      type="text"
                      value={person.name}
                      aria-label={`Nama ${pos.position}`}
                      onChange={(e) => setBoardField(pos.key, 'name', e.target.value)}
                      className="w-full px-md py-sm rounded-xl border border-outline bg-surface font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
                    />
                  </div>
                  <input
                    type="text"
                    value={person.desc}
                    aria-label={`Tugas ${pos.position}`}
                    onChange={(e) => setBoardField(pos.key, 'desc', e.target.value)}
                    className="w-full px-md py-sm rounded-xl border border-outline bg-surface font-body text-body-sm text-on-surface-body focus:border-primary focus:ring-primary"
                  />
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-sm pt-sm border-t border-outline">
            <span className="font-body text-body-sm text-on-surface-muted">Perubahan tersimpan otomatis ke halaman Profil &amp; Kontak Masjid.</span>
            <button
              type="button"
              onClick={() => saveProfilConfig('Bagan struktur & foto pengurus DKM berhasil diperbarui')}
              className="inline-flex items-center gap-sm px-xl py-sm rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change"
            >
              <Save className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span>Simpan Bagan &amp; Foto Pengurus</span>
            </button>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
          <article id="notifikasi" className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-md">
            <div className="flex items-center justify-between gap-sm">
              <h2 className="font-headline text-headline-md text-on-surface">Notifikasi Otomatis (WA &amp; Email)</h2>
              <span className="px-sm py-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">Terhubung</span>
            </div>

            <div className="divide-y divide-outline">
              {NOTIF_ITEMS.map((item) => (
                <label key={item.key} className="py-md flex items-center justify-between gap-md cursor-pointer">
                  <div>
                    <p className="font-title text-title-md text-on-surface">{item.title}</p>
                    <p className={`font-body text-body-sm text-on-surface-muted ${item.key === 'jumat' ? 'tabular-nums' : ''}`}>{item.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={cfg.notifications[item.key]}
                    onChange={(e) => {
                      const next = { ...cfg.notifications, [item.key]: e.target.checked };
                      setCfg((prev) => ({ ...prev, notifications: next }));
                      saveConfig({ ...cfg, notifications: next });
                      showToast(item.msg);
                    }}
                    className="rounded-sm border-outline-strong text-primary focus:ring-primary"
                  />
                </label>
              ))}
            </div>
          </article>

          <article id="keamanan-backup" className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col justify-between gap-md">
            <div className="flex flex-col gap-md">
              <div className="flex items-center justify-between gap-sm">
                <h2 className="font-headline text-headline-md text-on-surface">Keamanan &amp; Backup Database</h2>
                <span className="px-sm py-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">{cfg.backupSchedule}</span>
              </div>

              <div className="flex flex-col gap-xs">
                <label htmlFor="backup-schedule" className={labelCls}>Jadwal Backup Otomatis</label>
                <select
                  id="backup-schedule"
                  value={cfg.backupSchedule}
                  onChange={(e) => updateBackupSchedule(e.target.value)}
                  className={inputCls}
                >
                  {BACKUP_SCHEDULES.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>

              <div className="bg-background rounded-xl border border-outline p-lg flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface-muted">Backup Terakhir Berhasil</span>
                <p className="font-title text-title-md text-on-surface tabular-nums">{lastBackup}</p>
                <span className="font-body text-body-sm text-on-surface-muted">
                  Proteksi CSRF, XSS, Rate Limiting, dan validasi berkas maks. 2MB aktif.
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={runBackup}
              className="w-full inline-flex items-center justify-center gap-sm py-md px-lg rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change"
            >
              <DatabaseBackup className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span>Jalankan Backup Sekarang</span>
            </button>
          </article>
        </section>
      </main>

      {rbacOpen && (
        <div
          className="fixed inset-0 z-50 bg-on-background/50 flex items-center justify-center p-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rbac-modal-title"
          onClick={() => setRbacOpen(false)}
        >
          <div
            className="w-full max-w-md bg-surface rounded-2xl border border-outline shadow-xl p-xl flex flex-col gap-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-sm">
              <h3 id="rbac-modal-title" className="font-headline text-headline-md text-on-surface">
                {rbacIndex !== null ? 'Ubah Hak Akses Pengurus' : 'Tambah Akun Pengurus'}
              </h3>
              <button
                type="button"
                onClick={() => setRbacOpen(false)}
                aria-label="Tutup"
                className="w-8 h-8 rounded-xl bg-surface-subtle text-on-surface-body hover:text-on-surface flex items-center justify-center"
              >
                <X className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={submitRbacModal} className="flex flex-col gap-md">
              <div className="flex flex-col gap-xs">
                <label htmlFor="rbac-name" className={labelCls}>Nama Lengkap Pengurus</label>
                <input
                  id="rbac-name"
                  type="text"
                  required
                  placeholder="Contoh: Ust. Ridwan Hakim"
                  value={rbacForm.name}
                  onChange={(e) => setRbacForm((p) => ({ ...p, name: e.target.value }))}
                  className={inputCls}
                />
              </div>

              <div className="flex flex-col gap-xs">
                <label htmlFor="rbac-role" className={labelCls}>Peran (Role)</label>
                <select
                  id="rbac-role"
                  value={rbacForm.role}
                  onChange={(e) => setRbacForm((p) => ({ ...p, role: e.target.value }))}
                  className={inputCls}
                >
                  {RBAC_ROLES.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                <div className="flex flex-col gap-xs">
                  <label htmlFor="rbac-phone" className={labelCls}>Kontak Terdaftar</label>
                  <input
                    id="rbac-phone"
                    type="text"
                    required
                    placeholder="0812-xxxx-xxxx"
                    value={rbacForm.phone}
                    onChange={(e) => setRbacForm((p) => ({ ...p, phone: e.target.value }))}
                    className={`${inputCls} tabular-nums`}
                  />
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="rbac-status" className={labelCls}>Status Akun</label>
                  <select
                    id="rbac-status"
                    value={rbacForm.status}
                    onChange={(e) => setRbacForm((p) => ({ ...p, status: e.target.value }))}
                    className={inputCls}
                  >
                    {RBAC_STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-sm pt-sm">
                <button
                  type="button"
                  onClick={() => setRbacOpen(false)}
                  className="px-lg py-sm rounded-xl bg-surface border border-outline text-on-surface-body hover:bg-surface-subtle font-label text-label-md"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-lg py-sm rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md"
                >
                  Simpan Akun
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div
        hidden={!toast}
        role="status"
        aria-live="polite"
        className="fixed top-16 left-1/2 -translate-x-1/2 lg:left-auto lg:right-6 lg:translate-x-0 z-50 bg-on-surface text-surface px-lg py-sm rounded-xl shadow-md font-label text-label-md max-w-[calc(100vw-2rem)] text-center"
      >
        <span>{toast}</span>
      </div>
    </SuperAdminLayout>
  );
}
