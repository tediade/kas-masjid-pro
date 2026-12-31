import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Landmark,
  ShieldCheck,
  LogIn,
  MessageSquare,
  HeartHandshake,
  Clock,
  Compass,
  Building2,
  CheckCircle2,
  Wind,
  Accessibility,
  BookOpen,
  Car,
  HeartPulse,
  Mic,
  MapPin,
  Phone,
  Mail,
  Send,
  Home,
  ArrowLeftRight,
} from 'lucide-react';
import { loadConfig } from '../data-superadmin.js';

const inputCls =
  'w-full rounded-xl border border-outline bg-background px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary';

const FACILITY_ICONS = [Wind, Accessibility, BookOpen, Car, HeartPulse, Mic];

const PRAYER_ROWS = [
  { key: 'subuh', label: 'Subuh' },
  { key: 'dzuhur', label: 'Dzuhur' },
  { key: 'ashar', label: 'Ashar' },
  { key: 'maghrib', label: 'Maghrib' },
  { key: 'isya', label: 'Isya' },
];

const TIER2 = [
  { key: 'sekretaris', alt: 'Foto Sekretaris Umum', badge: 'bg-surface-subtle text-on-surface-body' },
  { key: 'bendahara', alt: 'Foto Bendahara', badge: 'bg-primary-container text-on-primary-container' },
  { key: 'dakwah', alt: 'Foto Bidang Dakwah & Sosial', badge: 'bg-secondary-container text-on-secondary-container' },
];

const TOPICS = [
  'Informasi Kajian & TPA',
  'Konsultasi Zakat, Infaq & Wakaf',
  'Peminjaman Aula / Fasilitas Masjid',
  'Saran & Masukan Transparansi',
];

export default function ProfilPage() {
  const [cfg] = useState(loadConfig);
  const [name, setName] = useState('');
  const [wa, setWa] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [msg, setMsg] = useState('');
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const showToast = useCallback((text) => {
    setToast(text);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const copyText = (text, message) => {
    if (text && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast(message);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    showToast(`Pesan dari ${name.trim() || 'Jamaah'} terkirim ke Sekretariat DKM.`);
    setName('');
    setWa('');
    setTopic(TOPICS[0]);
    setMsg('');
  };

  const ketua = cfg.board.ketua;

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <header className="sticky top-0 z-20 bg-surface border-b border-outline">
        <div className="w-full max-w-5xl mx-auto px-page-mobile md:px-page-desktop py-md flex items-center justify-between gap-sm">
          <Link to="/" className="flex items-center gap-sm min-w-0">
            <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
              <Landmark className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-title text-title-md text-on-surface leading-tight">{cfg.mosqueName}</p>
              <p className="font-label text-label-sm text-on-surface-muted">Transparansi Kas Umat</p>
            </div>
          </Link>

          <nav aria-label="Navigasi desktop jamaah" className="hidden md:flex items-center gap-lg">
            <Link to="/" className="font-label text-label-md text-on-surface-body hover:text-on-surface transition-colors duration-state-change">Beranda</Link>
            <Link to="/transparansi#program" className="font-label text-label-md text-on-surface-body hover:text-on-surface transition-colors duration-state-change">Program</Link>
            <Link to="/transparansi#mutasi" className="font-label text-label-md text-on-surface-body hover:text-on-surface transition-colors duration-state-change">Mutasi</Link>
            <Link to="/donasi" className="font-label text-label-md text-on-surface-body hover:text-on-surface transition-colors duration-state-change">Donasi</Link>
            <a href="#profil" className="font-label text-label-md text-primary">Profil &amp; Kontak</a>
          </nav>

          <div className="flex items-center gap-sm shrink-0">
            <span role="status" className="hidden lg:inline-flex items-center gap-xs px-sm py-xs rounded-full bg-primary-container text-on-primary-container shrink-0">
              <ShieldCheck className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
              <span className="font-label text-label-sm">Terverifikasi DKM</span>
            </span>
            <Link
              to="/login-pengurus"
              className="inline-flex items-center gap-xs px-md py-sm rounded-xl bg-surface border border-outline-strong text-on-surface hover:bg-surface-subtle transition-colors duration-state-change shrink-0"
            >
              <LogIn className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
              <span className="font-label text-label-md">Login Pengurus</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-page-mobile md:px-page-desktop pt-lg md:pt-xl pb-12 flex flex-col gap-2xl">
        <section id="profil" aria-labelledby="profil-headline" className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-stretch">
          <div className="lg:col-span-7 bg-surface rounded-2xl border border-outline shadow-sm p-xl md:p-2xl flex flex-col justify-between gap-xl">
            <div className="flex flex-col gap-md">
              <div className="inline-flex items-center gap-xs self-start px-md py-xs rounded-full bg-primary-container text-on-primary-container">
                <Landmark className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                <span className="font-label text-label-sm">{cfg.badgeText}</span>
              </div>

              <h1 id="profil-headline" className="font-display text-display-lg-mobile md:text-display-lg text-on-surface leading-tight">
                {cfg.mosqueName}
              </h1>

              <p className="font-body text-body-md text-on-surface-body leading-relaxed">{cfg.mosqueDesc}</p>

              <div className="flex flex-wrap items-center gap-sm pt-xs">
                <a
                  href="#hubungi"
                  className="inline-flex items-center justify-center gap-sm px-xl py-md rounded-xl bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
                >
                  <MessageSquare className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                  <span className="font-label text-label-lg">Hubungi Sekretariat</span>
                </a>
                <Link
                  to="/donasi"
                  className="inline-flex items-center justify-center gap-sm px-lg py-md rounded-xl bg-background border border-outline text-on-surface hover:bg-surface-subtle transition-colors duration-state-change"
                >
                  <HeartHandshake className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
                  <span className="font-label text-label-lg">Salurkan Infaq</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-md pt-lg border-t border-outline">
              <div className="flex flex-col gap-xs">
                <span className="font-title text-title-md text-on-surface tabular-nums">{cfg.capacity}</span>
                <span className="font-body text-body-sm text-on-surface-muted">Kapasitas ruang sholat</span>
              </div>
              <div className="flex flex-col gap-xs">
                <span className="font-title text-title-md text-on-surface">Terdaftar</span>
                <span className="font-body text-body-sm text-on-surface-muted">SIMAS Kemenag RI</span>
              </div>
              <div className="flex flex-col gap-xs">
                <span className="font-title text-title-md text-on-surface tabular-nums">24 Jam</span>
                <span className="font-body text-body-sm text-on-surface-muted">Area ibadah &amp; keamanan</span>
              </div>
            </div>
          </div>

          <article className="lg:col-span-5 bg-primary-hover text-on-primary rounded-2xl shadow-sm p-xl flex flex-col justify-between gap-lg">
            <div className="flex flex-col gap-xs">
              <div className="flex items-center justify-between gap-sm">
                <span className="font-label text-label-md text-primary-container">Jadwal Sholat Hari Ini</span>
                <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-primary-container text-on-primary-container shrink-0">
                  <Clock className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                  <span className="font-label text-label-sm tabular-nums">30 Des 2026</span>
                </span>
              </div>
              <p className="font-headline text-headline-md text-on-primary">{cfg.prayerTimes.region}</p>
            </div>

            <div className="flex flex-col gap-sm">
              {PRAYER_ROWS.map((p) => (
                <div key={p.key} className="flex items-center justify-between bg-on-primary/10 rounded-xl border border-on-primary/15 px-md py-sm">
                  <span className="font-label text-label-md text-on-primary">{p.label}</span>
                  <span className="font-title text-title-md text-on-primary tabular-nums">{cfg.prayerTimes[p.key]}</span>
                </div>
              ))}
            </div>

            <div className="bg-surface text-on-surface rounded-xl px-md py-sm flex items-center justify-between gap-sm">
              <span className="font-label text-label-sm text-on-surface-body">Sekretariat DKM</span>
              <span className="font-label text-label-sm text-primary tabular-nums">{cfg.officeHours}</span>
            </div>
          </article>
        </section>

        <section aria-labelledby="visi-title" className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-md">
            <div className="flex items-center gap-sm">
              <div className="w-9 h-9 rounded-xl bg-primary-container text-primary flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              </div>
              <h2 id="visi-title" className="font-headline text-headline-md text-on-surface">Visi &amp; Misi DKM</h2>
            </div>
            <p className="font-body text-body-md text-on-surface-body leading-relaxed">{cfg.vision}</p>
            <ul className="flex flex-col gap-sm pt-xs">
              {cfg.missions.map((m, i) => (
                <li key={i} className="flex items-start gap-sm">
                  <CheckCircle2 className="w-4 h-4 stroke-[1.75] text-primary shrink-0 mt-xs" aria-hidden="true" />
                  <span className="font-body text-body-sm text-on-surface-body">{m}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-md">
            <div className="flex items-center gap-sm">
              <div className="w-9 h-9 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              </div>
              <h2 className="font-headline text-headline-md text-on-surface">Fasilitas Jamaah</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
              {cfg.facilities.map((f, i) => {
                const Icon = FACILITY_ICONS[i] || Wind;
                return (
                  <div key={i} className="bg-background rounded-xl border border-outline p-md flex items-center gap-sm">
                    <Icon className="w-4 h-4 stroke-[1.75] text-primary shrink-0" aria-hidden="true" />
                    <span className="font-label text-label-md text-on-surface">{f}</span>
                  </div>
                );
              })}
            </div>
          </article>
        </section>

        <section aria-labelledby="pengurus-title" className="flex flex-col gap-md">
          <div className="flex items-center justify-between gap-sm">
            <div>
              <h2 id="pengurus-title" className="font-headline text-headline-md text-on-surface">Bagan Struktur Pengurus DKM</h2>
              <p className="font-body text-body-sm text-on-surface-muted">
                Susunan kepengurusan resmi yang dapat diperbarui melalui Panel Super Admin.
              </p>
            </div>
            <span className="font-label text-label-sm text-on-primary-container bg-primary-container px-sm py-xs rounded-full shrink-0">
              {cfg.boardPeriod}
            </span>
          </div>

          <div className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col items-center">
            <article className="w-full max-w-xs bg-background rounded-2xl border border-primary/30 p-lg flex flex-col items-center text-center gap-sm shadow-sm">
              <img
                src={ketua.photo}
                alt="Foto Ketua DKM"
                className="w-20 h-20 rounded-full object-cover border-2 border-primary"
              />
              <div className="flex flex-col items-center gap-xs">
                <span className="inline-flex items-center px-sm py-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                  {ketua.role}
                </span>
                <h3 className="font-title text-title-md text-on-surface">{ketua.name}</h3>
                <p className="font-body text-body-sm text-on-surface-muted text-balance">{ketua.desc}</p>
              </div>
            </article>

            <div className="hidden md:flex flex-col items-center w-full max-w-3xl" aria-hidden="true">
              <div className="w-px h-6 bg-outline-strong"></div>
              <div className="w-2/3 h-px bg-outline-strong"></div>
              <div className="w-full grid grid-cols-3">
                <div className="flex justify-center"><div className="w-px h-6 bg-outline-strong"></div></div>
                <div className="flex justify-center"><div className="w-px h-6 bg-outline-strong"></div></div>
                <div className="flex justify-center"><div className="w-px h-6 bg-outline-strong"></div></div>
              </div>
            </div>

            <div className="md:hidden w-px h-6 bg-outline-strong" aria-hidden="true"></div>

            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-md">
              {TIER2.map((tier) => {
                const item = cfg.board[tier.key];
                return (
                  <article key={tier.key} className="bg-background rounded-2xl border border-outline p-lg flex flex-col items-center text-center gap-sm">
                    <img src={item.photo} alt={tier.alt} className="w-16 h-16 rounded-full object-cover border border-outline-strong" />
                    <div className="flex flex-col items-center gap-xs">
                      <span className={`inline-flex items-center px-sm py-xs rounded-full font-label text-label-sm ${tier.badge}`}>
                        {item.role}
                      </span>
                      <h3 className="font-title text-title-md text-on-surface">{item.name}</h3>
                      <p className="font-body text-body-sm text-on-surface-muted">{item.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="hubungi" aria-labelledby="kontak-title" className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
          <article className="lg:col-span-7 bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-lg">
            <div className="flex flex-col gap-xs">
              <h2 id="kontak-title" className="font-headline text-headline-md text-on-surface">Kirim Pesan ke Sekretariat</h2>
              <p className="font-body text-body-sm text-on-surface-muted">
                Ajukan pertanyaan seputar kajian, konsultasi zakat, peminjaman aula, atau masukan untuk DKM.
              </p>
            </div>

            <form onSubmit={handleContactSubmit} className="flex flex-col gap-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <div className="flex flex-col gap-xs">
                  <label htmlFor="contact-name" className="font-label text-label-md text-on-surface">Nama Lengkap</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Contoh: Bapak Budi Santoso"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputCls}
                  />
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="contact-wa" className="font-label text-label-md text-on-surface">No. WhatsApp / Email</label>
                  <input
                    id="contact-wa"
                    type="text"
                    required
                    placeholder="0812-xxxx-xxxx"
                    value={wa}
                    onChange={(e) => setWa(e.target.value)}
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <label htmlFor="contact-topic" className="font-label text-label-md text-on-surface">Topik Pesan</label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className={inputCls}
                >
                  {TOPICS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-xs">
                <label htmlFor="contact-msg" className="font-label text-label-md text-on-surface">Isi Pesan</label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  required
                  placeholder="Tuliskan pertanyaan atau keperluan Anda untuk pengurus DKM..."
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  className={inputCls}
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto self-start inline-flex items-center justify-center gap-sm px-xl py-md rounded-xl bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
              >
                <Send className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                <span className="font-label text-label-lg">Kirim Pesan</span>
              </button>
            </form>
          </article>

          <aside className="lg:col-span-5 flex flex-col gap-md">
            <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-md">
              <h3 className="font-headline text-headline-md text-on-surface">Alamat &amp; Kontak Resmi</h3>

              <div className="flex items-start gap-md">
                <div className="w-9 h-9 rounded-xl bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-on-surface-muted">Lokasi Masjid</span>
                  <p className="font-body text-body-md text-on-surface">{cfg.address}</p>
                  <button
                    type="button"
                    onClick={() => showToast('Membuka titik lokasi Masjid Al-Ikhlas di peta...')}
                    className="self-start font-label text-label-sm text-primary hover:underline"
                  >
                    Lihat Petunjuk Arah
                  </button>
                </div>
              </div>

              <div className="border-t border-outline pt-md flex items-center justify-between gap-sm">
                <div className="flex items-center gap-md min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-primary-container text-primary flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-label text-label-sm text-on-surface-muted">WhatsApp Sekretariat</span>
                    <p className="font-title text-title-md text-on-surface tabular-nums truncate">{cfg.whatsapp}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(cfg.whatsapp, 'Nomor WhatsApp disalin')}
                  className="px-md py-xs rounded-xl bg-background border border-outline text-on-surface-body hover:bg-surface-subtle font-label text-label-sm shrink-0"
                >
                  Salin
                </button>
              </div>

              <div className="border-t border-outline pt-md flex items-center gap-md min-w-0">
                <div className="w-9 h-9 rounded-xl bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="font-label text-label-sm text-on-surface-muted">Email Resmi DKM</span>
                  <p className="font-body text-body-md text-on-surface truncate">{cfg.email}</p>
                </div>
              </div>
            </article>

            <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-sm">
              <div className="flex items-center justify-between gap-sm">
                <span className="font-label text-label-sm text-primary">Rekening Resmi Infaq &amp; Wakaf</span>
                <span className="font-label text-label-sm text-on-primary-container bg-primary-container px-sm py-xs rounded-full">{cfg.bankName}</span>
              </div>
              <div className="flex items-center justify-between gap-sm">
                <div>
                  <p className="font-mono text-mono-sm text-on-surface tabular-nums">{cfg.bankNumber}</p>
                  <p className="font-body text-body-sm text-on-surface-muted">{cfg.bankHolder}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(cfg.bankNumber, 'Nomor rekening disalin')}
                  className="px-md py-xs rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-sm shrink-0"
                >
                  Salin No. Rek
                </button>
              </div>
            </article>
          </aside>
        </section>
      </main>

      <footer className="bg-surface border-t border-outline pb-20 md:pb-0">
        <div className="w-full max-w-5xl mx-auto px-page-mobile md:px-page-desktop py-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-lg">
          <div className="flex flex-col gap-xs">
            <div className="flex items-center gap-sm">
              <div className="w-7 h-7 rounded-lg bg-primary-container text-primary flex items-center justify-center shrink-0">
                <Landmark className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </div>
              <span className="font-title text-title-md text-on-surface">DKM {cfg.mosqueName}</span>
            </div>
            <p className="font-body text-body-sm text-on-surface-muted">{cfg.address} • Portal Transparansi Kas Masjid Pro</p>
          </div>

          <div className="flex flex-wrap items-center gap-md">
            <Link to="/" className="font-label text-label-sm text-on-surface-body hover:text-primary transition-colors duration-state-change">Beranda</Link>
            <Link to="/transparansi#mutasi" className="font-label text-label-sm text-on-surface-body hover:text-primary transition-colors duration-state-change">Mutasi Kas</Link>
            <Link to="/donasi" className="font-label text-label-sm text-on-surface-body hover:text-primary transition-colors duration-state-change">Donasi Online</Link>
            <Link to="/login-pengurus" className="inline-flex items-center gap-xs font-label text-label-sm text-primary hover:underline">
              <LogIn className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
              <span>Login Pengurus</span>
            </Link>
          </div>
        </div>
      </footer>

      <nav aria-label="Navigasi utama jamaah" className="md:hidden fixed bottom-0 left-0 right-0 w-full z-30 bg-surface border-t border-outline px-md py-sm grid grid-cols-4 gap-xs">
        <Link to="/" className="flex flex-col items-center justify-center gap-xs py-xs rounded-xl text-on-surface-muted hover:text-on-surface">
          <Home className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          <span className="font-label text-label-sm">Beranda</span>
        </Link>
        <Link to="/transparansi#mutasi" className="flex flex-col items-center justify-center gap-xs py-xs rounded-xl text-on-surface-muted hover:text-on-surface">
          <ArrowLeftRight className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          <span className="font-label text-label-sm">Mutasi</span>
        </Link>
        <Link to="/donasi" className="flex flex-col items-center justify-center gap-xs py-xs rounded-xl text-on-surface-muted hover:text-on-surface">
          <HeartHandshake className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          <span className="font-label text-label-sm">Donasi</span>
        </Link>
        <a href="#profil" className="flex flex-col items-center justify-center gap-xs py-xs rounded-xl text-primary">
          <Landmark className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          <span className="font-label text-label-sm">Profil</span>
        </a>
      </nav>

      <div
        hidden={!toast}
        role="status"
        aria-live="polite"
        className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-on-surface text-surface px-lg py-sm rounded-xl shadow-md font-label text-label-md max-w-[calc(100vw-2rem)] text-center"
      >
        <span>{toast}</span>
      </div>
    </div>
  );
}
