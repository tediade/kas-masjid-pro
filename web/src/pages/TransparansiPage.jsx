import { useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Landmark,
  ShieldCheck,
  LogIn,
  HeartHandshake,
  FileSearch,
  Shield,
  Clock,
  ArrowRight,
  ArrowDownLeft,
  ArrowUpRight,
  Receipt,
  FileText,
  FileSpreadsheet,
  Download,
  FileDown,
  Eye,
  Copy,
  X,
  House,
  ArrowLeftRight,
} from 'lucide-react';
import {
  CHART_DATA,
  POS_DANA_HERO,
  PROGRAMS,
  MUTASI_DATA,
  MUTASI_FILTERS,
  STATIC_REPORTS,
  loadPortalLpj,
  formatRp,
} from '../data-transparansi.js';

const REPORT_ICON = {
  'file-text': FileText,
  'file-spreadsheet': FileSpreadsheet,
};

export default function TransparansiPage() {
  const [chartMode, setChartMode] = useState('bulanan');
  const [activeIdx, setActiveIdx] = useState(5);
  const [filter, setFilter] = useState('all');
  const [nota, setNota] = useState(null);
  const [toast, setToast] = useState(null);
  const [publishedLpj] = useState(loadPortalLpj);
  const toastTimer = useRef();

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const setMode = (mode) => {
    setChartMode(mode);
    setActiveIdx(5);
  };

  const chart = CHART_DATA[chartMode];
  const maxVal = useMemo(() => Math.max(...chart.map((d) => Math.max(d.in, d.out))), [chart]);
  const active = chart[activeIdx] || chart[chart.length - 1];

  const mutasiRows = useMemo(
    () => MUTASI_DATA.filter((m) => filter === 'all' || m.type === filter),
    [filter],
  );

  const openNotaModal = (title, date, amount, ref) => setNota({ title, date, amount, ref });
  const closeNota = () => setNota(null);

  const copyNotaSummary = () => {
    if (!nota) return;
    const text = `${nota.title} (${nota.date})\nNominal/Saldo: ${nota.amount}\nKeterangan: ${nota.ref}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast('Ringkasan laporan berhasil disalin ke papan klip.');
  };

  const openLpjNota = (item) => {
    openNotaModal(
      `LPJ ${item.period}`,
      item.docNo,
      item.balance,
      item.note || 'Disahkan resmi oleh Ketua DKM Masjid Al-Ikhlas.',
    );
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <header className="sticky top-0 z-20 bg-surface border-b border-outline">
        <div className="w-full max-w-5xl mx-auto px-page-mobile md:px-page-desktop py-md flex items-center justify-between gap-sm">
          <Link to="/" className="flex items-center gap-sm min-w-0">
            <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
              <Landmark className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-title text-title-md text-on-surface leading-tight">Masjid Al-Ikhlas</p>
              <p className="font-label text-label-sm text-on-surface-muted">Transparansi Kas Umat</p>
            </div>
          </Link>

          <nav aria-label="Navigasi desktop jamaah" className="hidden md:flex items-center gap-lg">
            <a href="#beranda" className="font-label text-label-md text-primary">Beranda</a>
            <a href="#program" className="font-label text-label-md text-on-surface-body hover:text-on-surface transition-colors duration-state-change">Program</a>
            <a href="#mutasi" className="font-label text-label-md text-on-surface-body hover:text-on-surface transition-colors duration-state-change">Mutasi</a>
            <Link to="/donasi" className="font-label text-label-md text-on-surface-body hover:text-on-surface transition-colors duration-state-change">Donasi</Link>
            <a href="#laporan" className="font-label text-label-md text-on-surface-body hover:text-on-surface transition-colors duration-state-change">Laporan</a>
            <Link to="/profil" className="font-label text-label-md text-on-surface-body hover:text-on-surface transition-colors duration-state-change">Profil &amp; Kontak</Link>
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
        <section id="beranda" aria-labelledby="hero-headline" className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-stretch">
          <div className="lg:col-span-7 bg-surface rounded-2xl border border-outline shadow-sm p-xl md:p-2xl flex flex-col justify-between gap-xl">
            <div className="flex flex-col gap-md">
              <div className="inline-flex items-center gap-xs self-start px-md py-xs rounded-full bg-primary-container text-on-primary-container">
                <span className="w-2 h-2 rounded-full bg-emerald-accent inline-block" aria-hidden="true"></span>
                <span className="font-label text-label-sm">Portal Resmi Transparansi Keuangan Masjid</span>
              </div>

              <h1 id="hero-headline" className="font-display text-display-lg-mobile md:text-display-lg text-on-surface leading-tight">
                Transparansi Amanah, Kemakmuran Umat.
              </h1>

              <p className="font-body text-body-md text-on-surface-body leading-relaxed">
                Pantau pemasukan dan pengeluaran kas Masjid Al-Ikhlas secara langsung, periksa bukti nota setiap transaksi, dan salurkan infaq terbaik Anda dengan mudah.
              </p>

              <div className="flex flex-wrap items-center gap-sm pt-xs">
                <Link
                  to="/donasi"
                  className="inline-flex items-center justify-center gap-sm px-xl py-md rounded-xl bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change"
                >
                  <HeartHandshake className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                  <span className="font-label text-label-lg">Salurkan Infaq</span>
                </Link>
                <a
                  href="#mutasi"
                  className="inline-flex items-center justify-center gap-sm px-lg py-md rounded-xl bg-background border border-outline text-on-surface hover:bg-surface-subtle transition-colors duration-state-change"
                >
                  <FileSearch className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
                  <span className="font-label text-label-lg">Lihat Mutasi</span>
                </a>
                <Link
                  to="/login-pengurus"
                  className="inline-flex items-center justify-center gap-xs px-lg py-md rounded-xl bg-surface border border-outline-strong text-on-surface-body hover:text-on-surface hover:bg-surface-subtle transition-colors duration-state-change"
                >
                  <Shield className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
                  <span className="font-label text-label-md">Portal Pengurus</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-md pt-lg border-t border-outline">
              <div className="flex flex-col gap-xs">
                <span className="font-title text-title-md text-on-surface">100% Terbuka</span>
                <span className="font-body text-body-sm text-on-surface-muted">Nota &amp; mutasi publik</span>
              </div>
              <div className="flex flex-col gap-xs">
                <span className="font-title text-title-md text-on-surface tabular-nums">3 Program</span>
                <span className="font-body text-body-sm text-on-surface-muted">Pembangunan aktif</span>
              </div>
              <div className="flex flex-col gap-xs">
                <span className="font-title text-title-md text-on-surface">Audit DKM</span>
                <span className="font-body text-body-sm text-on-surface-muted">Verifikasi berlapis</span>
              </div>
            </div>
          </div>

          <article className="lg:col-span-5 bg-primary-hover text-on-primary rounded-2xl shadow-sm p-xl flex flex-col justify-between gap-lg">
            <div className="flex flex-col gap-md">
              <div className="flex items-center justify-between gap-sm">
                <span className="font-label text-label-md text-primary-container">Total Saldo Kas Real-Time</span>
                <span role="status" aria-label="Pembaruan langsung aktif" className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-primary-container text-on-primary-container shrink-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-accent inline-block" aria-hidden="true"></span>
                  <span className="font-label text-label-sm">Live</span>
                </span>
              </div>

              <p className="font-display text-display-lg-mobile md:text-display-lg text-on-primary tabular-nums">Rp128.450.000</p>

              <div className="flex items-center gap-xs text-primary-container">
                <Clock className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                <span className="font-label text-label-sm tabular-nums">Diperbarui 30 Des 2026, 09:15 WIB</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-sm">
              {POS_DANA_HERO.map((pos, i) => (
                <div
                  key={pos.label}
                  className={`bg-on-primary/10 rounded-xl p-md flex flex-col gap-xs ${i === 1 ? 'border border-on-primary/25' : 'border border-on-primary/15'}`}
                >
                  <span className="font-label text-label-sm text-on-primary">{pos.label}</span>
                  <span className="font-title text-title-md text-on-primary tabular-nums">{pos.amount}</span>
                </div>
              ))}
            </div>

            <Link
              to="/donasi"
              className="w-full inline-flex items-center justify-between px-lg py-md rounded-xl bg-surface text-on-surface hover:bg-primary-container transition-colors duration-state-change"
            >
              <span className="font-label text-label-md">Lacak Status Donasi Anda</span>
              <ArrowRight className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
            </Link>
          </article>
        </section>

        <section aria-labelledby="arus-kas-title" className="flex flex-col gap-md">
          <div className="flex items-center justify-between gap-sm">
            <h2 id="arus-kas-title" className="font-headline text-headline-md text-on-surface">Arus Kas Masjid</h2>
            <div className="inline-flex rounded-xl bg-surface-subtle p-xs border border-outline" role="tablist" aria-label="Periode grafik arus kas">
              <button
                type="button"
                role="tab"
                aria-selected={chartMode === 'bulanan'}
                onClick={() => setMode('bulanan')}
                className={`px-md py-xs rounded-md font-label text-label-sm transition-colors duration-state-change ${
                  chartMode === 'bulanan' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-body'
                }`}
              >
                Bulanan
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={chartMode === 'tahunan'}
                onClick={() => setMode('tahunan')}
                className={`px-md py-xs rounded-md font-label text-label-sm transition-colors duration-state-change ${
                  chartMode === 'tahunan' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-body'
                }`}
              >
                Tahunan
              </button>
            </div>
          </div>

          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-lg">
            <div className="flex items-center justify-between gap-sm pb-md border-b border-outline">
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface-muted">{active.full}</span>
                <div className="flex items-center gap-lg">
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-on-surface-muted">Pemasukan</span>
                    <span className="font-label text-label-lg text-primary tabular-nums">+{formatRp(active.in)}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-on-surface-muted">Pengeluaran</span>
                    <span className="font-label text-label-lg text-danger tabular-nums">-{formatRp(active.out)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-6 gap-sm items-end h-36 pt-md">
              {chart.map((item, idx) => {
                const inH = Math.max(16, Math.round((item.in / maxVal) * 100));
                const outH = Math.max(12, Math.round((item.out / maxVal) * 100));
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`${item.full}: Pemasukan ${formatRp(item.in)}, Pengeluaran ${formatRp(item.out)}`}
                    className="flex flex-col items-center gap-xs h-full justify-end focus:outline-none"
                  >
                    <div className={`w-full flex items-end justify-center gap-xs h-24 px-xs rounded-lg ${isSelected ? 'bg-background' : ''}`}>
                      <div
                        className={`w-2.5 rounded-t-sm ${isSelected ? 'bg-primary' : 'bg-primary/50'}`}
                        style={{ height: `${inH}%` }}
                      ></div>
                      <div
                        className={`w-2.5 rounded-t-sm ${isSelected ? 'bg-rose-accent' : 'bg-rose-accent/50'}`}
                        style={{ height: `${outH}%` }}
                      ></div>
                    </div>
                    <span className={`font-label text-label-sm tabular-nums ${isSelected ? 'text-on-surface' : 'text-on-surface-muted'}`}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-xl pt-xs">
              <div className="flex items-center gap-xs">
                <span className="w-2.5 h-2.5 rounded-sm bg-primary inline-block"></span>
                <span className="font-label text-label-sm text-on-surface-muted">Pemasukan</span>
              </div>
              <div className="flex items-center gap-xs">
                <span className="w-2.5 h-2.5 rounded-sm bg-rose-accent inline-block"></span>
                <span className="font-label text-label-sm text-on-surface-muted">Pengeluaran</span>
              </div>
            </div>
          </article>
        </section>

        <section id="program" aria-labelledby="program-title" className="flex flex-col gap-md">
          <div className="flex items-center justify-between gap-sm">
            <h2 id="program-title" className="font-headline text-headline-md text-on-surface">Program &amp; Pembangunan</h2>
            <span className="font-label text-label-sm text-on-secondary-container bg-secondary-container px-sm py-xs rounded-full shrink-0">3 Aktif</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            {PROGRAMS.map((p) => (
              <article key={p.id} className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col justify-between gap-md">
                <div className="flex flex-col gap-sm">
                  <div className="flex items-start justify-between gap-sm">
                    <div>
                      <h3 className="font-title text-title-md text-on-surface">{p.title}</h3>
                      <p className="font-body text-body-sm text-on-surface-muted tabular-nums">{p.detail}</p>
                    </div>
                    <span
                      className={`font-label text-label-md px-sm py-xs rounded-full tabular-nums shrink-0 ${
                        p.tone === 'amber'
                          ? 'text-on-secondary-container bg-secondary-container'
                          : 'text-on-primary-container bg-primary-container'
                      }`}
                    >
                      {p.percent}%
                    </span>
                  </div>
                  <div
                    className="w-full h-2.5 rounded-full bg-surface-subtle overflow-hidden"
                    role="progressbar"
                    aria-valuenow={p.percent}
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-label={`Progres ${p.title} ${p.percent}%`}
                  >
                    <div
                      className={`h-full rounded-full ${p.tone === 'amber' ? 'bg-amber-accent' : 'bg-primary'}`}
                      style={{ width: `${p.percent}%` }}
                    ></div>
                  </div>
                </div>
                <Link
                  to="/donasi"
                  className="inline-flex items-center justify-between pt-sm border-t border-outline font-label text-label-sm text-primary hover:underline"
                >
                  <span>Infaq Program Ini</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section id="mutasi" aria-labelledby="mutasi-title" className="flex flex-col gap-md">
          <div className="flex items-center justify-between gap-sm">
            <h2 id="mutasi-title" className="font-headline text-headline-md text-on-surface">Mutasi Kas Terbuka</h2>
            <span className="font-label text-label-sm text-on-surface-muted">Desember 2026</span>
          </div>

          <div className="flex flex-col gap-sm">
            <div className="flex items-center gap-sm">
              {MUTASI_FILTERS.map((f) => {
                const isActive = filter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setFilter(f.key)}
                    className={`px-md py-xs rounded-full font-label text-label-sm transition-colors duration-state-change ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface border border-outline text-on-surface-body'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-surface rounded-2xl border border-outline shadow-sm divide-y divide-outline">
            {mutasiRows.map((m) => (
              <div key={m.id} className="p-lg flex items-center justify-between gap-md">
                <div className="flex items-center gap-md min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-xs ${
                      m.type === 'in' ? 'bg-primary-container text-primary' : 'bg-danger-container text-danger'
                    }`}
                  >
                    {m.type === 'in' ? (
                      <ArrowDownLeft className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0 flex flex-col gap-xs">
                    <p className="font-title text-title-md text-on-surface truncate">{m.title}</p>
                    <p className="font-body text-body-sm text-on-surface-muted tabular-nums">{m.meta}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-xs shrink-0">
                  <span className={`font-label text-label-lg tabular-nums ${m.type === 'in' ? 'text-primary' : 'text-danger'}`}>
                    {m.amount}
                  </span>
                  <button
                    type="button"
                    onClick={() => openNotaModal(m.title, m.notaDate, m.notaAmount, m.notaRef)}
                    className="inline-flex items-center gap-xs text-primary hover:underline font-label text-label-sm"
                  >
                    <Receipt className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                    <span>Lihat Nota</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="laporan" aria-labelledby="laporan-title" className="flex flex-col gap-md">
          <h2 id="laporan-title" className="font-headline text-headline-md text-on-surface">Pusat Unduhan Laporan</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            {publishedLpj.map((item) => (
              <article
                key={item.docNo}
                className="bg-surface rounded-2xl border border-primary/30 shadow-sm p-lg flex items-center justify-between gap-md"
              >
                <div className="flex items-center gap-md min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-primary-container text-primary flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-title text-title-md text-on-surface truncate">LPJ {item.period}</h3>
                    <p className="font-body text-body-sm text-on-surface-muted tabular-nums truncate">
                      {item.docNo} • Saldo {item.balance}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openLpjNota(item)}
                  className="inline-flex items-center gap-xs px-md py-sm rounded-xl bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change shrink-0"
                >
                  <Eye className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                  <span className="font-label text-label-md">Lihat</span>
                </button>
              </article>
            ))}

            {STATIC_REPORTS.map((r) => {
              const Icon = REPORT_ICON[r.icon];
              return (
                <article key={r.id} className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex items-center justify-between gap-md">
                  <div className="flex items-center gap-md min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        r.tone === 'secondary' ? 'bg-secondary-container text-on-secondary-container' : 'bg-primary-container text-primary'
                      }`}
                    >
                      <Icon className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-title text-title-md text-on-surface truncate">{r.title}</h3>
                      <p className="font-body text-body-sm text-on-surface-muted tabular-nums">{r.meta}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => showToast(r.toast)}
                    className={`inline-flex items-center gap-xs px-md py-sm rounded-xl transition-colors duration-state-change shrink-0 ${
                      r.tone === 'secondary'
                        ? 'bg-surface border border-outline text-on-surface hover:bg-surface-subtle'
                        : 'bg-primary text-on-primary hover:bg-primary-hover'
                    }`}
                  >
                    <Download className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                    <span className="font-label text-label-md">Unduh</span>
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="bg-surface border-t border-outline pb-20 md:pb-0">
        <div className="w-full max-w-5xl mx-auto px-page-mobile md:px-page-desktop py-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-lg">
          <div className="flex flex-col gap-xs">
            <div className="flex items-center gap-sm">
              <div className="w-7 h-7 rounded-lg bg-primary-container text-primary flex items-center justify-center shrink-0">
                <Landmark className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </div>
              <span className="font-title text-title-md text-on-surface">DKM Masjid Al-Ikhlas</span>
            </div>
            <p className="font-body text-body-sm text-on-surface-muted">Jl. Merdeka No. 45 • Portal Transparansi Kas Masjid Pro</p>
          </div>

          <div className="flex flex-wrap items-center gap-md">
            <a href="#program" className="font-label text-label-sm text-on-surface-body hover:text-primary transition-colors duration-state-change">Program</a>
            <a href="#mutasi" className="font-label text-label-sm text-on-surface-body hover:text-primary transition-colors duration-state-change">Mutasi Kas</a>
            <Link to="/donasi" className="font-label text-label-sm text-on-surface-body hover:text-primary transition-colors duration-state-change">Donasi Online</Link>
            <Link to="/profil" className="font-label text-label-sm text-on-surface-body hover:text-primary transition-colors duration-state-change">Profil &amp; Kontak</Link>
            <Link to="/login-pengurus" className="inline-flex items-center gap-xs font-label text-label-sm text-primary hover:underline">
              <LogIn className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
              <span>Login Pengurus</span>
            </Link>
          </div>
        </div>
      </footer>

      <nav aria-label="Navigasi utama jamaah" className="md:hidden fixed bottom-0 left-0 right-0 w-full z-30 bg-surface border-t border-outline px-md py-sm grid grid-cols-4 gap-xs">
        <a href="#beranda" className="flex flex-col items-center justify-center gap-xs py-xs rounded-xl text-primary">
          <House className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          <span className="font-label text-label-sm">Beranda</span>
        </a>
        <a href="#mutasi" className="flex flex-col items-center justify-center gap-xs py-xs rounded-xl text-on-surface-muted hover:text-on-surface">
          <ArrowLeftRight className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          <span className="font-label text-label-sm">Mutasi</span>
        </a>
        <Link to="/donasi" className="flex flex-col items-center justify-center gap-xs py-xs rounded-xl text-on-surface-muted hover:text-on-surface">
          <HeartHandshake className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          <span className="font-label text-label-sm">Donasi</span>
        </Link>
        <a href="#laporan" className="flex flex-col items-center justify-center gap-xs py-xs rounded-xl text-on-surface-muted hover:text-on-surface">
          <FileDown className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          <span className="font-label text-label-sm">Laporan</span>
        </a>
      </nav>

      {nota && (
        <div
          className="fixed inset-0 z-40 bg-on-background/50 flex items-end sm:items-center justify-center p-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="nota-modal-title"
          onClick={closeNota}
        >
          <div
            className="bg-surface rounded-2xl border border-outline shadow-lg w-full max-w-sm p-xl flex flex-col gap-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-sm">
              <div>
                <span className="font-label text-label-sm text-primary">Bukti Nota Terverifikasi</span>
                <h3 id="nota-modal-title" className="font-title text-title-md text-on-surface mt-xs">{nota.title}</h3>
              </div>
              <button
                type="button"
                onClick={closeNota}
                aria-label="Tutup pratinjau nota"
                className="w-8 h-8 rounded-xl bg-surface-subtle text-on-surface-body flex items-center justify-center"
              >
                <X className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-background rounded-xl border border-outline p-lg flex flex-col gap-sm">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-on-surface-muted tabular-nums">{nota.date}</span>
                <span className="font-label text-label-lg text-on-surface tabular-nums">{nota.amount}</span>
              </div>
              <p className="font-mono text-mono-sm text-on-surface-body">{nota.ref}</p>
            </div>
            <div className="grid grid-cols-2 gap-sm">
              <button
                type="button"
                onClick={copyNotaSummary}
                className="w-full py-md px-md rounded-xl bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change inline-flex items-center justify-center gap-xs"
              >
                <Copy className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                <span>Salin Ringkasan</span>
              </button>
              <button
                type="button"
                onClick={closeNota}
                className="w-full py-md px-md rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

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
