import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, FileCheck2, Send } from 'lucide-react';
import BendaharaLayout from '../components/BendaharaLayout.jsx';
import { PERIODS, SCOPES, REPORT_SUMMARY, READY_REPORTS } from '../data-laporan.js';

export default function LaporanEksporPage() {
  const [period, setPeriod] = useState(PERIODS[0].value);
  const [scope, setScope] = useState(SCOPES[0].value);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const copyReportText = () => {
    const text = [
      `Laporan Kas — ${period}`,
      `Cakupan: ${scope}`,
      `Pemasukan: ${REPORT_SUMMARY.pemasukan}`,
      `Pengeluaran: ${REPORT_SUMMARY.pengeluaran}`,
      `Saldo Akhir Kas: ${REPORT_SUMMARY.saldo}`,
    ].join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast('Ringkasan laporan berhasil disalin ke papan klip.');
  };

  return (
    <BendaharaLayout
      title="Laporan & Ekspor Keuangan"
      subtitle="Susun laporan Jumat, rekap mutasi bulanan, dan ajukan LPJ untuk disahkan Ketua DKM."
      activeKey="laporan"
      action={
        <Link
          to="/dkm/terbitkan-lpj"
          className="inline-flex items-center gap-xs px-md py-sm rounded-xl bg-primary-container text-on-primary-container hover:bg-primary/15 font-label text-label-md transition-colors duration-state-change shrink-0"
        >
          <FileCheck2 className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
          <span>Buka Pengesahan LPJ</span>
        </Link>
      }
    >
      <main id="laporan-ekspor" className="flex-1 p-page-mobile lg:p-page-desktop flex flex-col gap-2xl max-w-6xl w-full mx-auto">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
          <div className="lg:col-span-7 bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-md">
            <h2 className="font-headline text-headline-md text-on-surface">Susun Paket Laporan</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              <div className="flex flex-col gap-xs">
                <label htmlFor="rep-period" className="font-label text-label-md text-on-surface">Periode</label>
                <select
                  id="rep-period"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-md"
                >
                  {PERIODS.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-xs">
                <label htmlFor="rep-scope" className="font-label text-label-md text-on-surface">Cakupan Dana</label>
                <select
                  id="rep-scope"
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-md"
                >
                  {SCOPES.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="bg-background rounded-xl border border-outline p-md flex flex-col gap-xs">
              <span className="font-label text-label-sm text-primary">Catatan Kesiapan Audit</span>
              <p className="font-body text-body-sm text-on-surface-body">{REPORT_SUMMARY.auditNote}</p>
            </div>

            <div className="flex flex-wrap items-center gap-sm">
              <button
                type="button"
                onClick={copyReportText}
                className="inline-flex items-center gap-xs px-lg py-sm rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change"
              >
                <Copy className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                <span>Salin Ringkasan Mading</span>
              </button>
              <button
                type="button"
                onClick={() => showToast('Rekap laporan siap dikirim ke Ketua DKM untuk pengesahan.')}
                className="inline-flex items-center gap-xs px-lg py-sm rounded-xl bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change"
              >
                <Send className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                <span>Ajukan ke Ketua DKM</span>
              </button>
            </div>
          </div>

          <article className="lg:col-span-5 bg-primary-hover text-on-primary rounded-2xl shadow-sm p-xl flex flex-col gap-lg">
            <div className="flex items-center justify-between gap-sm">
              <span className="font-label text-label-sm text-primary-container">Pratinjau Ringkasan</span>
              <span className="px-sm py-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">Terverifikasi</span>
            </div>
            <div>
              <h3 className="font-headline text-headline-md text-on-primary">Laporan Kas — {period}</h3>
              <p className="font-body text-body-sm text-primary-container">Cakupan: {scope}</p>
            </div>
            <div className="flex flex-col gap-sm">
              <div className="flex items-center justify-between bg-on-primary/10 rounded-xl border border-on-primary/15 px-md py-sm">
                <span className="font-body text-body-sm text-primary-container">Total Pemasukan</span>
                <span className="font-title text-title-md text-on-primary tabular-nums">{REPORT_SUMMARY.pemasukan}</span>
              </div>
              <div className="flex items-center justify-between bg-on-primary/10 rounded-xl border border-on-primary/15 px-md py-sm">
                <span className="font-body text-body-sm text-primary-container">Total Pengeluaran</span>
                <span className="font-title text-title-md text-on-primary tabular-nums">{REPORT_SUMMARY.pengeluaran}</span>
              </div>
              <div className="flex items-center justify-between bg-surface text-on-surface rounded-xl px-md py-sm">
                <span className="font-label text-label-md text-on-surface-body">Saldo Akhir Kas</span>
                <span className="font-title text-title-md text-primary tabular-nums">{REPORT_SUMMARY.saldo}</span>
              </div>
            </div>
          </article>
        </section>

        <section className="flex flex-col gap-md">
          <h2 className="font-headline text-headline-md text-on-surface">Paket Laporan Siap Publikasi</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            {READY_REPORTS.map((r) => (
              <article key={r.id} className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex items-center justify-between gap-md">
                <div className="min-w-0">
                  <h3 className="font-title text-title-md text-on-surface truncate">{r.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-muted">{r.desc}</p>
                </div>
                {r.action === 'copy' ? (
                  <button
                    type="button"
                    onClick={copyReportText}
                    className="px-md py-sm rounded-xl bg-primary-container text-on-primary-container hover:bg-primary/15 font-label text-label-sm shrink-0"
                  >
                    Salin Teks
                  </button>
                ) : (
                  <Link
                    to="/transparansi#laporan"
                    className="px-md py-sm rounded-xl bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-sm shrink-0"
                  >
                    Buka Portal
                  </Link>
                )}
              </article>
            ))}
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
