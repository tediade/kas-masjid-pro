import { useCallback, useMemo, useRef, useState } from 'react';
import {
  RefreshCw,
  Image,
  Landmark,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import BendaharaLayout from '../components/BendaharaLayout.jsx';
import { INITIAL_QUEUE, BANK_ACCOUNT_LABEL, formatRpVerifikasi } from '../data-verifikasi.js';

const STATUS_BADGE = {
  valid: 'px-sm py-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm',
  fix: 'px-sm py-xs rounded-full bg-danger-container text-on-danger-container font-label text-label-sm',
};

const STATUS_LABEL = { valid: 'Valid', fix: 'Perbaikan' };

export default function VerifikasiDonasiPage() {
  const [queue, setQueue] = useState(INITIAL_QUEUE);
  const [activeIndex, setActiveIndex] = useState(0);
  const [note, setNote] = useState('');
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const pendingCount = useMemo(
    () => queue.filter((item) => item.status === 'pending').length,
    [queue],
  );

  const active = queue[activeIndex] || queue[0];

  const selectItem = (idx) => {
    setActiveIndex(idx);
    setNote('');
  };

  const verifyCurrent = (isValid) => {
    setQueue((prev) => prev.map((item, i) => (i === activeIndex ? { ...item, status: isValid ? 'valid' : 'fix' } : item)));
    showToast(
      isValid
        ? `${active.id} Valid! e-Kwitansi PDF dikirim ke WhatsApp donatur.`
        : `${active.id} ditandai Perlu Perbaikan. Notifikasi dikirim.`,
    );
  };

  return (
    <BendaharaLayout
      title="Verifikasi Donasi Masuk"
      subtitle="Cocokkan bukti transfer donatur dengan mutasi rekening bank, lalu kirim e-Kwitansi otomatis."
      activeKey="verifikasi"
      badgeText="Mutasi BSI Tersinkron"
      notificationCount={pendingCount}
    >
      <main id="split-view" className="flex-1 p-page-mobile lg:p-page-desktop max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
        <section aria-labelledby="queue-title" className="lg:col-span-5 bg-surface rounded-2xl border border-outline shadow-sm flex flex-col overflow-hidden">
          <div className="p-lg border-b border-outline flex items-center justify-between gap-sm">
            <h2 id="queue-title" className="font-title text-title-md text-on-surface">Antrean Transfer Masuk</h2>
            <span className="font-label text-label-sm bg-secondary-container text-on-secondary-container px-sm py-xs rounded-full tabular-nums">
              {pendingCount} Menunggu
            </span>
          </div>

          <div className="divide-y divide-outline">
            {queue.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectItem(idx)}
                  className={`w-full text-left p-lg flex items-center justify-between gap-md transition-colors duration-state-change ${
                    isActive ? 'bg-primary-container' : 'bg-surface hover:bg-background'
                  }`}
                >
                  <div className="min-w-0 flex flex-col gap-xs">
                    <div className="flex items-center gap-xs">
                      <span className="font-mono text-mono-sm text-on-surface-muted">{item.id}</span>
                      {item.status !== 'pending' ? (
                        <span className={STATUS_BADGE[item.status]}>{STATUS_LABEL[item.status]}</span>
                      ) : !item.matched ? (
                        <span className="px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">Selisih</span>
                      ) : null}
                    </div>
                    <p className="font-title text-title-md text-on-surface truncate">{item.donor}</p>
                    <p className="font-body text-body-sm text-on-surface-muted truncate">{item.program}</p>
                  </div>
                  <span className="font-label text-label-lg text-primary tabular-nums shrink-0">{formatRpVerifikasi(item.amt)}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="detail-title" className="lg:col-span-7 bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-lg">
          <div className="flex items-center justify-between gap-sm pb-md border-b border-outline">
            <div>
              <span className="font-mono text-mono-sm text-primary">{active.id}</span>
              <h2 id="detail-title" className="font-headline text-headline-md text-on-surface mt-xs">Pencocokan Bukti &amp; Mutasi</h2>
            </div>
            <span
              className={`inline-flex items-center gap-xs px-md py-xs rounded-full font-label text-label-sm ${
                active.matched
                  ? 'bg-primary-container text-on-primary-container'
                  : 'bg-secondary-container text-on-secondary-container'
              }`}
            >
              {active.matched ? (
                <CheckCircle2 className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
              ) : null}
              <span>{active.matched ? 'Nominal Cocok' : 'Perlu Cek Selisih'}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <div className="bg-background rounded-xl border border-outline p-lg flex flex-col gap-sm">
              <div className="flex items-center justify-between gap-xs">
                <span className="font-label text-label-sm text-on-surface-muted">Bukti Unggahan Donatur</span>
                <Image className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
              </div>
              <div className="bg-surface rounded-xl border border-outline p-md flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface-muted">Nominal Tertera</span>
                <p className="font-display text-headline-md text-on-surface tabular-nums">{formatRpVerifikasi(active.amt)}</p>
                <span className="font-body text-body-sm text-on-surface-body">Pengirim: {active.donor}</span>
                <span className="font-body text-body-sm text-on-surface-muted">Pos: {active.program}</span>
                <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">{active.time}</span>
              </div>
            </div>

            <div className="bg-background rounded-xl border border-outline p-lg flex flex-col gap-sm">
              <div className="flex items-center justify-between gap-xs">
                <span className="font-label text-label-sm text-on-surface-muted">Mutasi Rekening BSI</span>
                <Landmark className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
              </div>
              <div className="bg-surface rounded-xl border border-outline p-md flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface-muted">Kredit Masuk</span>
                <p className="font-display text-headline-md text-primary tabular-nums">+{formatRpVerifikasi(active.bankAmt)}</p>
                <span className="font-body text-body-sm text-on-surface-body">{active.bankRef}</span>
                <span className="font-body text-body-sm text-on-surface-muted tabular-nums">{BANK_ACCOUNT_LABEL}</span>
                <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">{active.bankTime}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-xs">
            <label htmlFor="verify-note" className="font-label text-label-md text-on-surface">
              Catatan Bendahara (Wajib jika Perlu Perbaikan)
            </label>
            <input
              id="verify-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-lg py-md rounded-xl border border-outline bg-background text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
              placeholder="Contoh: Nominal pada struk buram, mohon unggah ulang bukti transfer."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-xs">
            <button
              type="button"
              onClick={() => verifyCurrent(false)}
              className="inline-flex items-center justify-center gap-sm py-md px-lg rounded-xl bg-danger-container text-on-danger-container hover:bg-danger hover:text-on-danger font-label text-label-lg transition-colors duration-state-change"
            >
              <AlertCircle className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span>Perlu Perbaikan</span>
            </button>

            <button
              type="button"
              onClick={() => verifyCurrent(true)}
              className="inline-flex items-center justify-center gap-sm py-md px-lg rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change"
            >
              <CheckCircle2 className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span>Valid &amp; Kirim e-Kwitansi</span>
            </button>
          </div>
        </section>
      </main>

      <div
        hidden={!toast}
        role="status"
        aria-live="polite"
        className="fixed top-16 left-1/2 -translate-x-1/2 lg:left-auto lg:right-6 lg:translate-x-0 z-50 bg-on-surface text-surface px-lg py-sm rounded-xl shadow-md font-label text-label-md max-w-[calc(100vw-2rem)] text-center"
      >
        <span>{toast}</span>
      </div>
    </BendaharaLayout>
  );
}
