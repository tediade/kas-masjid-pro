import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Coins,
  Copy,
  Download,
  FileCheck2,
  Heart,
  Lock,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react';
import {
  DONASI_PROGRAMS,
  DONASI_AMOUNTS,
  DONASI_DEFAULTS,
  TRACKER_DEFAULT_CODE,
  TRACKER_STEPS,
  BANK_ACCOUNT,
  formatRp,
} from '../data-donasi.js';

const PROGRAM_ICONS = {
  sparkles: Sparkles,
  'building-2': Building2,
  heart: Heart,
  coins: Coins,
};

export default function FormDonasiPage() {
  const [mode, setMode] = useState('wizard');
  const [step, setStep] = useState(1);
  const [program, setProgram] = useState(DONASI_DEFAULTS.program);
  const [amount, setAmount] = useState(DONASI_DEFAULTS.amount);
  const [customAmount, setCustomAmount] = useState(String(DONASI_DEFAULTS.amount));
  const [donorName, setDonorName] = useState(DONASI_DEFAULTS.donorName);
  const [anonymous, setAnonymous] = useState(false);
  const [donorContact, setDonorContact] = useState(DONASI_DEFAULTS.donorContact);
  const [donorNote, setDonorNote] = useState('');
  const [payMethod, setPayMethod] = useState('qris');
  const [file, setFile] = useState(null);
  const [trackerCode, setTrackerCode] = useState(TRACKER_DEFAULT_CODE);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const chooseAmount = (val) => {
    setAmount(val);
    setCustomAmount(String(val));
  };

  const handleCustomAmount = (val) => {
    setCustomAmount(val);
    const parsed = parseInt(val || '0', 10);
    setAmount(Math.max(0, parsed));
  };

  const toggleAnonymous = (checked) => {
    setAnonymous(checked);
    if (checked) {
      setDonorName(DONASI_DEFAULTS.anonymousName);
    } else {
      setDonorName(DONASI_DEFAULTS.donorName);
    }
  };

  const handleFile = (e) => {
    const selected = e.target.files && e.target.files[0];
    if (selected) setFile(selected);
  };

  const clearFile = () => setFile(null);

  const submitDonation = () => {
    showToast('Donasi diterima! Kode: INV-20261230-042');
    setMode('tracker');
  };

  const copyRekening = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(BANK_ACCOUNT.numberRaw).catch(() => {});
    }
    showToast('No. Rekening BSI 7123-4567-89 disalin');
  };

  const stepActiveClass = 'bg-primary-container text-on-primary-container';
  const stepInactiveClass = 'text-on-surface-muted';
  const circleActiveClass = 'w-5 h-5 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-sm tabular-nums';
  const circleInactiveClass = 'w-5 h-5 rounded-full bg-surface-subtle text-on-surface-body flex items-center justify-center font-label text-label-sm tabular-nums';

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <header className="sticky top-0 z-20 bg-surface border-b border-outline">
        <div className="w-full max-w-2xl mx-auto px-page-mobile md:px-page-desktop py-md flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm min-w-0">
            <Link
              to="/#transparansi"
              aria-label="Kembali ke Transparansi Kas"
              className="w-9 h-9 rounded-xl bg-surface-subtle text-on-surface-body hover:text-on-surface flex items-center justify-center shrink-0 transition-colors duration-state-change"
            >
              <ArrowLeft className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </Link>
            <div className="min-w-0">
              <h1 className="font-title text-title-md text-on-surface leading-tight truncate">Infaq &amp; Donasi Online</h1>
              <p className="font-label text-label-sm text-on-surface-muted">Masjid Al-Ikhlas</p>
            </div>
          </div>
          <span
            role="status"
            className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-primary-container text-on-primary-container shrink-0"
          >
            <Lock className="w-3 h-3 stroke-[1.75]" aria-hidden="true" />
            <span className="font-label text-label-sm">Amanah</span>
          </span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-2xl mx-auto px-page-mobile md:px-page-desktop py-lg flex flex-col gap-xl">
        <div className="grid grid-cols-2 gap-xs bg-surface-subtle p-xs rounded-xl border border-outline" role="tablist" aria-label="Mode donasi dan pelacakan">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'wizard'}
            onClick={() => setMode('wizard')}
            className={`py-sm px-md rounded-md font-label text-label-md transition-colors duration-state-change ${
              mode === 'wizard' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-body'
            }`}
          >
            Salurkan Infaq
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'tracker'}
            onClick={() => setMode('tracker')}
            className={`py-sm px-md rounded-md font-label text-label-md transition-colors duration-state-change ${
              mode === 'tracker' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-body'
            }`}
          >
            Lacak Status
          </button>
        </div>

        {mode === 'wizard' && (
          <section id="wizard-section" className="flex flex-col gap-lg">
            <nav aria-label="Langkah donasi" className="bg-surface rounded-2xl border border-outline p-md grid grid-cols-3 gap-xs">
              {[
                { n: 1, label: 'Nominal' },
                { n: 2, label: 'Donatur' },
                { n: 3, label: 'Bayar' },
              ].map(({ n, label }) => {
                const active = step === n;
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setStep(n)}
                    className={`flex items-center justify-center gap-xs py-xs px-sm rounded-xl ${active ? stepActiveClass : stepInactiveClass}`}
                  >
                    <span className={active ? circleActiveClass : circleInactiveClass}>{n}</span>
                    <span className="font-label text-label-sm">{label}</span>
                  </button>
                );
              })}
            </nav>

            {step === 1 && (
              <div className="flex flex-col gap-lg">
                <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-lg">
                  <div className="flex flex-col gap-xs">
                    <h2 className="font-headline text-headline-md text-on-surface">1. Pilih Pos Dana</h2>
                    <p className="font-body text-body-sm text-on-surface-muted">Dana disalurkan sesuai amanah pos yang Anda pilih.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-sm">
                    {DONASI_PROGRAMS.map((p) => {
                      const Icon = PROGRAM_ICONS[p.icon];
                      const active = program === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setProgram(p.id)}
                          className={`text-left p-md rounded-xl flex flex-col gap-xs transition-colors duration-state-change ${
                            active
                              ? 'border-2 border-primary bg-primary-container'
                              : 'border border-outline bg-surface hover:border-outline-strong'
                          }`}
                        >
                          <Icon className={`w-4 h-4 stroke-[1.75] ${p.iconClass}`} aria-hidden="true" />
                          <span className={`font-label text-label-md ${active ? 'text-on-primary-container' : 'text-on-surface'}`}>
                            {p.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-col gap-sm pt-sm border-t border-outline">
                    <label htmlFor="custom-amount" className="font-label text-label-md text-on-surface">Pilih Nominal Infaq</label>
                    <div className="grid grid-cols-3 gap-sm">
                      {DONASI_AMOUNTS.map((a) => {
                        const active = amount === a.value;
                        return (
                          <button
                            key={a.value}
                            type="button"
                            onClick={() => chooseAmount(a.value)}
                            className={`py-sm px-sm rounded-xl font-label text-label-md tabular-nums transition-colors duration-state-change ${
                              active
                                ? 'border-2 border-primary bg-primary-container text-on-primary-container'
                                : 'border border-outline bg-surface text-on-surface hover:border-outline-strong'
                            }`}
                          >
                            {a.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="relative mt-xs">
                      <span className="absolute left-lg top-1/2 -translate-y-1/2 font-label text-label-lg text-on-surface-muted">Rp</span>
                      <input
                        id="custom-amount"
                        type="number"
                        min="10000"
                        step="5000"
                        value={customAmount}
                        onChange={(e) => handleCustomAmount(e.target.value)}
                        className="w-full pl-12 pr-lg py-md rounded-xl border border-outline bg-background text-on-surface font-title text-title-md tabular-nums focus:border-primary focus:ring-primary"
                        placeholder="Nominal lainnya (min. 10.000)"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full inline-flex items-center justify-center gap-sm px-xl py-md rounded-xl bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
                  >
                    <span className="font-label text-label-lg">Lanjut ke Data Donatur</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                  </button>
                </article>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-lg">
                <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-lg">
                  <div className="flex items-center justify-between gap-sm pb-md border-b border-outline">
                    <div>
                      <span className="font-label text-label-sm text-on-surface-muted">Ringkasan Pilihan</span>
                      <p className="font-title text-title-md text-primary tabular-nums">{program} • {formatRp(amount)}</p>
                    </div>
                    <button type="button" onClick={() => setStep(1)} className="font-label text-label-sm text-primary hover:underline">
                      Ubah
                    </button>
                  </div>

                  <div className="flex flex-col gap-md">
                    <div className="flex flex-col gap-xs">
                      <label htmlFor="donor-name" className="font-label text-label-md text-on-surface">Nama Donatur</label>
                      <input
                        id="donor-name"
                        type="text"
                        value={donorName}
                        disabled={anonymous}
                        onChange={(e) => setDonorName(e.target.value)}
                        className="w-full px-lg py-md rounded-xl border border-outline bg-background text-on-surface font-body text-body-md focus:border-primary focus:ring-primary disabled:opacity-60"
                        placeholder="Masukkan nama lengkap"
                      />
                    </div>

                    <label className="flex items-center gap-sm cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={anonymous}
                        onChange={(e) => toggleAnonymous(e.target.checked)}
                        className="rounded-sm border-outline-strong text-primary focus:ring-primary"
                      />
                      <span className="font-body text-body-sm text-on-surface-body">
                        Sembunyikan nama di mutasi publik (Hamba Allah)
                      </span>
                    </label>

                    <div className="flex flex-col gap-xs">
                      <label htmlFor="donor-contact" className="font-label text-label-md text-on-surface">No. WhatsApp / Email</label>
                      <input
                        id="donor-contact"
                        type="text"
                        value={donorContact}
                        onChange={(e) => setDonorContact(e.target.value)}
                        className="w-full px-lg py-md rounded-xl border border-outline bg-background text-on-surface font-body text-body-md tabular-nums focus:border-primary focus:ring-primary"
                        placeholder="Untuk pengiriman e-Kwitansi PDF"
                      />
                    </div>

                    <div className="flex flex-col gap-xs">
                      <label htmlFor="donor-note" className="font-label text-label-md text-on-surface">Doa atau Catatan (Opsional)</label>
                      <textarea
                        id="donor-note"
                        rows={2}
                        value={donorNote}
                        onChange={(e) => setDonorNote(e.target.value)}
                        className="w-full px-lg py-md rounded-xl border border-outline bg-background text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
                        placeholder="Semoga menjadi amal jariyah untuk keluarga..."
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-sm">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="col-span-1 py-md px-md rounded-xl bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-lg transition-colors duration-state-change"
                    >
                      Kembali
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="col-span-2 inline-flex items-center justify-center gap-sm py-md px-lg rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change"
                    >
                      <span>Lanjut Pembayaran</span>
                      <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-col gap-lg">
                <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-lg">
                  <div className="flex items-center justify-between gap-sm pb-md border-b border-outline">
                    <div>
                      <span className="font-label text-label-sm text-on-surface-muted">Total Transfer</span>
                      <p className="font-display text-headline-lg text-primary tabular-nums">{formatRp(amount)}</p>
                    </div>
                    <span className="font-label text-label-sm bg-primary-container text-on-primary-container px-sm py-xs rounded-full">
                      {program}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-xs bg-surface-subtle p-xs rounded-xl border border-outline" role="tablist" aria-label="Metode pembayaran">
                    <button
                      type="button"
                      onClick={() => setPayMethod('qris')}
                      className={`py-xs px-md rounded-md font-label text-label-sm ${
                        payMethod === 'qris' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-body'
                      }`}
                    >
                      QRIS Instan
                    </button>
                    <button
                      type="button"
                      onClick={() => setPayMethod('bank')}
                      className={`py-xs px-md rounded-md font-label text-label-sm ${
                        payMethod === 'bank' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-body'
                      }`}
                    >
                      Transfer Bank
                    </button>
                  </div>

                  {payMethod === 'qris' ? (
                    <div className="bg-background rounded-xl border border-outline p-lg flex flex-col items-center gap-sm text-center">
                      <span className="font-label text-label-md text-on-surface">DKM MASJID AL-IKHLAS</span>
                      <span className="font-mono text-mono-sm text-on-surface-muted">NMID: ID1026000481920</span>
                      <div className="w-40 h-40 bg-surface rounded-xl border border-outline p-md flex items-center justify-center">
                        <svg viewBox="0 0 100 100" className="w-full h-full text-on-surface" aria-label="Kode QRIS Masjid Al-Ikhlas">
                          <rect x="6" y="6" width="26" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="5"></rect>
                          <rect x="13" y="13" width="12" height="12" rx="1" fill="currentColor"></rect>
                          <rect x="68" y="6" width="26" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="5"></rect>
                          <rect x="75" y="13" width="12" height="12" rx="1" fill="currentColor"></rect>
                          <rect x="6" y="68" width="26" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="5"></rect>
                          <rect x="13" y="75" width="12" height="12" rx="1" fill="currentColor"></rect>
                          <rect x="42" y="10" width="6" height="6" fill="currentColor"></rect>
                          <rect x="52" y="10" width="6" height="12" fill="currentColor"></rect>
                          <rect x="42" y="22" width="10" height="6" fill="currentColor"></rect>
                          <rect x="10" y="42" width="12" height="6" fill="currentColor"></rect>
                          <rect x="28" y="42" width="6" height="14" fill="currentColor"></rect>
                          <rect x="42" y="42" width="16" height="16" rx="2" fill="currentColor"></rect>
                          <rect x="66" y="42" width="8" height="8" fill="currentColor"></rect>
                          <rect x="82" y="42" width="10" height="12" fill="currentColor"></rect>
                          <rect x="42" y="66" width="8" height="10" fill="currentColor"></rect>
                          <rect x="56" y="66" width="12" height="6" fill="currentColor"></rect>
                          <rect x="74" y="66" width="18" height="8" fill="currentColor"></rect>
                          <rect x="44" y="84" width="14" height="8" fill="currentColor"></rect>
                          <rect x="66" y="82" width="10" height="10" fill="currentColor"></rect>
                          <rect x="82" y="82" width="10" height="10" fill="currentColor"></rect>
                        </svg>
                      </div>
                      <p className="font-body text-body-sm text-on-surface-muted">
                        Pindai dengan GoPay, OVO, Dana, ShopeePay, atau Mobile Banking.
                      </p>
                    </div>
                  ) : (
                    <div className="bg-background rounded-xl border border-outline p-lg flex flex-col gap-md">
                      <div className="flex items-center justify-between gap-sm">
                        <div>
                          <span className="font-label text-label-sm text-on-surface-muted">{BANK_ACCOUNT.bank}</span>
                          <p className="font-title text-title-md text-on-surface tabular-nums mt-xs">{BANK_ACCOUNT.number}</p>
                          <p className="font-body text-body-sm text-on-surface-body">{BANK_ACCOUNT.holder}</p>
                        </div>
                        <button
                          type="button"
                          onClick={copyRekening}
                          className="inline-flex items-center gap-xs px-md py-sm rounded-xl bg-surface border border-outline text-primary hover:bg-surface-subtle font-label text-label-sm shrink-0"
                        >
                          <Copy className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                          <span>Salin</span>
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-xs">
                    <label htmlFor="bukti-upload" className="font-label text-label-md text-on-surface">Unggah Bukti Transfer</label>
                    <label
                      htmlFor="bukti-upload"
                      className="border-2 border-dashed border-outline-strong rounded-xl bg-background p-lg flex flex-col items-center justify-center gap-xs cursor-pointer hover:border-primary transition-colors duration-state-change"
                    >
                      <UploadCloud className="w-6 h-6 stroke-[1.75] text-primary" aria-hidden="true" />
                      <span className="font-label text-label-md text-on-surface">Pilih foto nota atau screenshot transfer</span>
                      <span className="font-label text-label-sm text-on-surface-muted">Format .jpg, .png, .pdf (maks. 2MB)</span>
                      <input
                        id="bukti-upload"
                        type="file"
                        accept=".jpg,.jpeg,.png,.pdf"
                        className="sr-only"
                        onChange={handleFile}
                      />
                    </label>

                    {file && (
                      <div className="mt-xs bg-primary-container border border-outline rounded-xl p-md flex items-center justify-between gap-sm">
                        <div className="flex items-center gap-sm min-w-0">
                          <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center shrink-0 text-primary">
                            <FileCheck2 className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-label text-label-md text-on-primary-container truncate">{file.name}</p>
                            <p className="font-label text-label-sm text-on-primary-container tabular-nums">
                              Siap dikirim • {Math.max(1, Math.round(file.size / 1024))} KB
                            </p>
                          </div>
                        </div>
                        <button type="button" onClick={clearFile} aria-label="Hapus lampiran" className="text-on-primary-container p-xs">
                          <X className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-sm">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="col-span-1 py-md px-md rounded-xl bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-lg transition-colors duration-state-change"
                    >
                      Kembali
                    </button>
                    <button
                      type="button"
                      onClick={submitDonation}
                      className="col-span-2 inline-flex items-center justify-center gap-sm py-md px-lg rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change"
                    >
                      <CheckCircle2 className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                      <span>Konfirmasi Donasi</span>
                    </button>
                  </div>
                </article>
              </div>
            )}
          </section>
        )}

        {mode === 'tracker' && (
          <section id="tracker-section" className="flex flex-col gap-lg">
            <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-lg">
              <div className="flex flex-col gap-xs">
                <h2 className="font-headline text-headline-md text-on-surface">Pelacak Status Donasi</h2>
                <p className="font-body text-body-sm text-on-surface-muted">
                  Pantau verifikasi transfer dan unduh e-Kwitansi resmi masjid.
                </p>
              </div>

              <div className="flex items-center gap-sm">
                <input
                  type="text"
                  value={trackerCode}
                  onChange={(e) => setTrackerCode(e.target.value)}
                  className="flex-1 px-lg py-md rounded-xl border border-outline bg-background text-on-surface font-mono text-mono-sm focus:border-primary focus:ring-primary"
                  placeholder="Masukkan Kode Donasi"
                />
                <button
                  type="button"
                  onClick={() => showToast(`Menampilkan status donasi ${trackerCode}`)}
                  className="px-lg py-md rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md shrink-0"
                >
                  Cek
                </button>
              </div>

              <div className="bg-background rounded-xl border border-outline p-lg flex items-center justify-between gap-sm">
                <div>
                  <span className="font-mono text-mono-sm text-on-surface-muted">{trackerCode}</span>
                  <p className="font-title text-title-md text-on-surface mt-xs">Pembangunan Masjid</p>
                  <p className="font-body text-body-sm text-on-surface-muted tabular-nums">30 Des 2026 • Hamba Allah</p>
                </div>
                <span className="font-title text-title-md text-primary tabular-nums shrink-0">Rp100.000</span>
              </div>

              <ol className="flex flex-col gap-md pl-xs">
                {TRACKER_STEPS.map((s) => (
                  <li key={s.title} className="flex items-center gap-md">
                    <div className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className={`font-label text-label-md ${s.active ? 'text-primary' : 'text-on-surface'}`}>{s.title}</p>
                      <p className="font-body text-body-sm text-on-surface-muted tabular-nums">{s.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <button
                type="button"
                onClick={() => showToast(`Menyiapkan e-Kwitansi Resmi PDF (${trackerCode})...`)}
                className="w-full inline-flex items-center justify-center gap-sm px-xl py-md rounded-xl bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change"
              >
                <Download className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                <span className="font-label text-label-lg">Unduh e-Kwitansi Resmi</span>
              </button>
            </article>
          </section>
        )}
      </main>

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
