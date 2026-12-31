import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileCheck2, ShieldCheck } from 'lucide-react';
import DkmLayout from '../components/DkmLayout.jsx';
import {
  LPJ_DEFAULTS,
  LPJ_PERIODS,
  LPJ_CHECKLIST,
  loadPublishedLpj,
  savePublishedLpj,
} from '../data-lpj.js';

export default function TerbitkanLpjPage() {
  const [period, setPeriod] = useState(LPJ_PERIODS[0].value);
  const [docNo, setDocNo] = useState(LPJ_DEFAULTS.docNo);
  const [note, setNote] = useState(LPJ_DEFAULTS.note);
  const [checks, setChecks] = useState(() => LPJ_CHECKLIST.map(() => true));
  const [archive, setArchive] = useState(loadPublishedLpj);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const toggleCheck = (idx) => {
    setChecks((prev) => prev.map((val, i) => (i === idx ? !val : val)));
  };

  const handlePublish = (e) => {
    e.preventDefault();
    const trimmedDocNo = docNo.trim() || LPJ_DEFAULTS.docNo;
    const trimmedNote = note.trim() || 'Telah disahkan oleh Ketua DKM Masjid Al-Ikhlas.';
    const nextList = [
      {
        docNo: trimmedDocNo,
        period,
        balance: LPJ_DEFAULTS.balance,
        note: trimmedNote,
      },
      ...loadPublishedLpj().filter((item) => item.docNo !== trimmedDocNo),
    ];
    savePublishedLpj(nextList);
    setArchive(nextList);
    showToast(`LPJ ${period} berhasil disahkan dan dipublikasikan ke Portal Jamaah.`);
  };

  const copySummary = (item) => {
    const summary = [
      `LPJ Kas Masjid Al-Ikhlas (${item.period})`,
      `Nomor: ${item.docNo}`,
      `Saldo Akhir: ${item.balance}`,
      `Catatan: ${item.note || ''}`,
    ].join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }
    showToast(`Ringkasan ${item.docNo} berhasil disalin ke papan klip.`);
  };

  return (
    <DkmLayout
      title="Terbitkan LPJ Resmi Masjid"
      subtitle="Sahkan Laporan Pertanggungjawaban (LPJ) untuk dipublikasikan ke halaman Transparansi Jamaah."
      activeKey="lpj"
      pendingCount={3}
      badgeIcon={ShieldCheck}
      badgeText="Otorisasi Ketua DKM"
      hideNotifications
    >
      <main id="lpj" className="flex-1 p-page-mobile lg:p-page-desktop flex flex-col gap-2xl max-w-6xl w-full mx-auto">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
          <form
            onSubmit={handlePublish}
            className="lg:col-span-7 bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-md"
          >
            <h2 className="font-headline text-headline-md text-on-surface">Pengesahan Laporan Baru</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              <div className="flex flex-col gap-xs">
                <label htmlFor="lpj-period" className="font-label text-label-md text-on-surface">Periode Laporan</label>
                <select
                  id="lpj-period"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
                >
                  {LPJ_PERIODS.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-xs">
                <label htmlFor="lpj-doc-no" className="font-label text-label-md text-on-surface">Nomor Dokumen Resmi</label>
                <input
                  id="lpj-doc-no"
                  type="text"
                  value={docNo}
                  onChange={(e) => setDocNo(e.target.value)}
                  className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-mono text-mono-sm focus:border-primary focus:ring-primary"
                />
              </div>
            </div>

            <div className="flex flex-col gap-xs">
              <label htmlFor="lpj-note" className="font-label text-label-md text-on-surface">Catatan Pengantar Ketua DKM</label>
              <textarea
                id="lpj-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
              />
            </div>

            <div className="bg-background rounded-xl border border-outline p-md flex flex-col gap-sm">
              <span className="font-label text-label-md text-on-surface">Daftar Periksa Kepatuhan DKM</span>
              {LPJ_CHECKLIST.map((item, idx) => (
                <label key={item} className="flex items-center gap-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checks[idx]}
                    onChange={() => toggleCheck(idx)}
                    required
                    className="rounded-sm border-outline-strong text-primary focus:ring-primary"
                  />
                  <span className="font-body text-body-sm text-on-surface-body">{item}</span>
                </label>
              ))}
            </div>

            <button
              type="submit"
              className="self-start inline-flex items-center gap-sm px-xl py-md rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change"
            >
              <FileCheck2 className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span>Terbitkan &amp; Publikasikan LPJ</span>
            </button>
          </form>

          <article className="lg:col-span-5 bg-primary-hover text-on-primary rounded-2xl shadow-sm p-xl flex flex-col gap-lg">
            <div className="flex items-center justify-between gap-sm">
              <span className="font-label text-label-sm text-primary-container">Pratinjau Dokumen LPJ</span>
              <span className="px-sm py-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">Siap Sah</span>
            </div>

            <div>
              <h3 className="font-headline text-headline-md text-on-primary">LPJ Kas Masjid — {period}</h3>
              <p className="font-body text-body-sm text-primary-container">DKM Masjid Al-Ikhlas Kota Baru</p>
            </div>

            <div className="flex flex-col gap-sm">
              <div className="flex items-center justify-between bg-on-primary/10 rounded-xl border border-on-primary/15 px-md py-sm">
                <span className="font-body text-body-sm text-primary-container">Total Pemasukan</span>
                <span className="font-title text-title-md text-on-primary tabular-nums">{LPJ_DEFAULTS.pemasukan}</span>
              </div>
              <div className="flex items-center justify-between bg-on-primary/10 rounded-xl border border-on-primary/15 px-md py-sm">
                <span className="font-body text-body-sm text-primary-container">Total Pengeluaran</span>
                <span className="font-title text-title-md text-on-primary tabular-nums">{LPJ_DEFAULTS.pengeluaran}</span>
              </div>
              <div className="flex items-center justify-between bg-surface text-on-surface rounded-xl px-md py-sm">
                <span className="font-label text-label-md text-on-surface-body">Saldo Akhir Kas</span>
                <span className="font-title text-title-md text-primary tabular-nums">{LPJ_DEFAULTS.balance}</span>
              </div>
            </div>

            <div className="pt-sm border-t border-on-primary/20 flex items-center justify-between text-body-sm">
              <div>
                <p className="font-label text-label-sm text-primary-container">Disahkan oleh</p>
                <p className="font-title text-title-md text-on-primary">H. Ahmad Dahlan</p>
              </div>
              <div className="text-right">
                <p className="font-label text-label-sm text-primary-container">Disusun oleh</p>
                <p className="font-title text-title-md text-on-primary">Bpk. Surya</p>
              </div>
            </div>
          </article>
        </section>

        <section aria-labelledby="arsip-lpj-title" className="flex flex-col gap-md">
          <h2 id="arsip-lpj-title" className="font-headline text-headline-md text-on-surface">Arsip LPJ yang Telah Diterbitkan</h2>
          <div className="w-full overflow-x-auto bg-surface rounded-2xl border border-outline shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline bg-background">
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Nomor Dokumen</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Periode</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Saldo Akhir</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Status Publikasi</span></th>
                  <th scope="col" className="px-lg py-md text-right"><span className="font-label text-label-md text-on-surface-muted">Aksi</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {archive.map((item) => (
                  <tr key={item.docNo} className="hover:bg-background">
                    <td className="px-lg py-md"><span className="font-mono text-mono-sm text-primary">{item.docNo}</span></td>
                    <td className="px-lg py-md"><span className="font-title text-title-md text-on-surface">{item.period}</span></td>
                    <td className="px-lg py-md"><span className="font-label text-label-lg text-on-surface tabular-nums">{item.balance}</span></td>
                    <td className="px-lg py-md"><span className="px-sm py-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">Publik (Jamaah)</span></td>
                    <td className="px-lg py-md text-right">
                      <div className="inline-flex items-center justify-end gap-xs">
                        <button
                          type="button"
                          onClick={() => copySummary(item)}
                          className="px-md py-xs rounded-xl bg-primary-container text-on-primary-container hover:bg-primary/15 font-label text-label-sm transition-colors duration-state-change"
                        >
                          Salin Ringkasan
                        </button>
                        <Link
                          to="/transparansi#laporan"
                          className="px-md py-xs rounded-xl bg-surface border border-outline text-on-surface-body hover:bg-surface-subtle font-label text-label-sm"
                        >
                          Lihat di Portal
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
    </DkmLayout>
  );
}
