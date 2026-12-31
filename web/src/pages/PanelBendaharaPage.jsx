import { useCallback, useMemo, useRef, useState } from 'react';
import {
  Building2,
  Bell,
  Plus,
  QrCode,
  Vault,
  TrendingUp,
  FileSpreadsheet,
  FileText,
  Copy,
  X,
  Camera,
} from 'lucide-react';
import BendaharaLayout from '../components/BendaharaLayout.jsx';
import {
  WALLET_CARDS,
  TAGIHAN_RUTIN,
  WA_REPORT_TEXT,
  POS_DANA_OPTIONS,
  WALLET_OPTIONS,
  TX_FILTERS,
  INITIAL_TX_HISTORY,
  INVENTARIS_RINGKAS,
} from '../data-panel.js';
import { todayId, formatSignedAmount } from '../data-bendahara.js';

const WALLET_ICONS = {
  building: Building2,
  qr: QrCode,
  vault: Vault,
  trending: TrendingUp,
};

function statusBadge(status) {
  return status === 'Menunggu DKM'
    ? 'bg-secondary-container text-on-secondary-container'
    : 'bg-primary-container text-on-primary-container';
}

export default function PanelBendaharaPage() {
  const [txHistory, setTxHistory] = useState(INITIAL_TX_HISTORY);
  const [txFilter, setTxFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [txType, setTxType] = useState('Pemasukan');
  const [txDesc, setTxDesc] = useState('Infaq Kotak Amal Jumat');
  const [txPos, setTxPos] = useState(POS_DANA_OPTIONS[0]);
  const [txWallet, setTxWallet] = useState(WALLET_OPTIONS[0]);
  const [txAmount, setTxAmount] = useState('4250000');
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const rows = useMemo(
    () => txHistory.filter((tx) => txFilter === 'all' || tx.kind === txFilter),
    [txHistory, txFilter],
  );

  const openTxModal = (type, desc, amt) => {
    if (type) setTxType(type);
    if (desc) setTxDesc(desc);
    if (amt) setTxAmount(String(amt));
    setModalOpen(true);
  };

  const saveTx = () => {
    const desc = txDesc.trim() || 'Transaksi Baru';
    const amt = parseInt(txAmount || '0', 10);
    const isExpense = txType === 'Pengeluaran';
    const needsApproval = isExpense && amt > 1000000;

    setTxHistory((prev) => [
      {
        id: `h-${Date.now()}`,
        date: todayId(),
        desc,
        pos: txPos,
        wallet: txWallet,
        status: needsApproval ? 'Menunggu DKM' : 'Tercatat • Nota Ada',
        kind: isExpense ? 'out' : 'in',
        amount: amt,
      },
      ...prev,
    ]);
    setModalOpen(false);
    showToast(
      needsApproval
        ? 'Pengeluaran > Rp1 Jt dikirim ke antrean persetujuan Ketua DKM.'
        : `${txType} berhasil dicatat ke buku kas.`,
    );
  };

  const copyWaReport = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(WA_REPORT_TEXT).catch(() => {});
    }
    showToast('Teks Laporan Kas Jumat disalin untuk WhatsApp');
  };

  return (
    <BendaharaLayout
      title="Panel Bendahara & Manajemen Keuangan"
      subtitle="Kelola saldo per dompet, catat mutasi berlampiran nota, inventaris, dan laporan Jumat."
      activeKey="ringkasan"
      action={
        <div className="flex items-center gap-sm lg:gap-md shrink-0">
          <button
            type="button"
            onClick={() => showToast('5 donasi transfer masuk menunggu verifikasi manual')}
            aria-label="Notifikasi bendahara"
            className="relative w-10 h-10 rounded-xl bg-surface border border-outline text-on-surface-body hover:bg-surface-subtle flex items-center justify-center transition-colors duration-state-change"
          >
            <Bell className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-xs rounded-full bg-danger text-on-danger font-label text-label-sm tabular-nums"
            >
              5
            </span>
          </button>
          <button
            type="button"
            onClick={() => openTxModal()}
            className="inline-flex items-center justify-center gap-sm px-md lg:px-lg py-sm rounded-xl bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change"
          >
            <Plus className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            <span className="font-label text-label-md">Catat</span>
          </button>
        </div>
      }
    >
      <main className="flex-1 p-page-mobile lg:p-page-desktop flex flex-col gap-2xl max-w-6xl w-full mx-auto">
        <section id="ringkasan" aria-label="Saldo per rekening dan arus kas" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
          {WALLET_CARDS.map((card) => {
            const Icon = WALLET_ICONS[card.icon];
            return (
              <article key={card.id} className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
                <div className="flex items-center justify-between gap-sm">
                  <span className="font-label text-label-sm text-on-surface-muted">{card.label}</span>
                  <Icon className={`w-4 h-4 stroke-[1.75] ${card.tone === 'secondary' ? 'text-secondary' : 'text-primary'}`} aria-hidden="true" />
                </div>
                <p className="font-display text-headline-lg text-on-surface tabular-nums">{card.amount}</p>
                {card.out ? (
                  <p className="font-label text-label-lg text-danger tabular-nums">{card.out}</p>
                ) : (
                  <span className="font-body text-body-sm text-on-surface-muted tabular-nums">{card.detail}</span>
                )}
              </article>
            );
          })}
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
          <article id="tagihan" className="lg:col-span-5 bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-md">
            <div className="flex items-center justify-between gap-sm">
              <h2 className="font-headline text-headline-md text-on-surface">Pengingat Tagihan Rutin</h2>
              <span className="font-label text-label-sm bg-secondary-container text-on-secondary-container px-sm py-xs rounded-full">3 Jatuh Tempo</span>
            </div>

            <div className="divide-y divide-outline">
              {TAGIHAN_RUTIN.map((t) => (
                <div key={t.id} className="py-md flex items-center justify-between gap-sm">
                  <div>
                    <p className="font-title text-title-md text-on-surface">{t.title}</p>
                    <p className="font-body text-body-sm text-on-surface-muted tabular-nums">{t.due}</p>
                  </div>
                  <div className="flex items-center gap-sm shrink-0">
                    <span className="font-label text-label-md text-on-surface tabular-nums">{t.amountLabel}</span>
                    <button
                      type="button"
                      onClick={() => openTxModal('Pengeluaran', t.title, t.amount)}
                      className="px-sm py-xs rounded-xl bg-primary-container text-on-primary-container font-label text-label-sm"
                    >
                      Catat
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article id="laporan-generator" className="lg:col-span-7 bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-md">
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <div>
                <h2 className="font-headline text-headline-md text-on-surface">Generator Laporan Otomatis</h2>
                <p className="font-body text-body-sm text-on-surface-muted">
                  Template siap cetak A4 atau bagikan langsung ke grup WhatsApp jamaah.
                </p>
              </div>
              <div className="flex items-center gap-xs">
                <button
                  type="button"
                  onClick={() => showToast('Mengunduh Buku Besar Desember 2026 (.xlsx)...')}
                  className="inline-flex items-center gap-xs px-md py-xs rounded-xl bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-sm"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 stroke-[1.75] text-primary" aria-hidden="true" />
                  <span>Ekspor .XLSX</span>
                </button>
                <button
                  type="button"
                  onClick={() => showToast('Mengunduh Buku Besar Desember 2026 (.pdf)...')}
                  className="inline-flex items-center gap-xs px-md py-xs rounded-xl bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-sm"
                >
                  <FileText className="w-3.5 h-3.5 stroke-[1.75] text-danger" aria-hidden="true" />
                  <span>Ekspor .PDF</span>
                </button>
              </div>
            </div>

            <div className="bg-background rounded-xl border border-outline p-lg flex flex-col gap-sm">
              <div className="flex items-center justify-between gap-sm">
                <span className="font-label text-label-md text-primary">Template Laporan Kas Jumat (26 Des 2026)</span>
                <button
                  type="button"
                  onClick={copyWaReport}
                  className="inline-flex items-center gap-xs px-md py-xs rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-sm"
                >
                  <Copy className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                  <span>Salin Teks WA</span>
                </button>
              </div>
              <pre className="font-mono text-mono-sm text-on-surface-body whitespace-pre-wrap leading-relaxed">{WA_REPORT_TEXT}</pre>
            </div>
          </article>
        </section>

        <section id="catatan-transaksi" aria-labelledby="catatan-tx-title" className="flex flex-col gap-md">
          <div className="flex flex-wrap items-center justify-between gap-md">
            <div>
              <h2 id="catatan-tx-title" className="font-headline text-headline-md text-on-surface">Catatan Transaksi Terbaru</h2>
              <p className="font-body text-body-sm text-on-surface-muted">
                Riwayat pencatatan pemasukan dan pengeluaran multi-pos beserta lampiran nota.
              </p>
            </div>
            <div className="flex items-center gap-xs" role="group" aria-label="Filter catatan transaksi">
              {TX_FILTERS.map((f) => {
                const active = txFilter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setTxFilter(f.key)}
                    className={`px-md py-xs rounded-full font-label text-label-sm ${
                      active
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

          <div className="w-full overflow-x-auto bg-surface rounded-2xl border border-outline shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline bg-background">
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Tanggal</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Keterangan</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Pos Dana &amp; Dompet</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Nota / Status</span></th>
                  <th scope="col" className="px-lg py-md text-right"><span className="font-label text-label-md text-on-surface-muted">Nominal</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {rows.map((tx) => (
                  <tr key={tx.id} className="hover:bg-background transition-colors duration-state-change">
                    <td className="px-lg py-md"><span className="font-body text-body-sm text-on-surface-muted tabular-nums">{tx.date}</span></td>
                    <td className="px-lg py-md"><span className="font-title text-title-md text-on-surface">{tx.desc}</span></td>
                    <td className="px-lg py-md"><span className="font-body text-body-md text-on-surface-body">{tx.pos} • {tx.wallet}</span></td>
                    <td className="px-lg py-md">
                      <span className={`inline-flex items-center px-sm py-xs rounded-full font-label text-label-sm ${statusBadge(tx.status)}`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="px-lg py-md text-right">
                      <span className={`font-label text-label-lg tabular-nums ${tx.kind === 'out' ? 'text-danger' : 'text-primary'}`}>
                        {formatSignedAmount(tx.kind, tx.amount)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="inventaris" aria-labelledby="inventaris-title" className="flex flex-col gap-md">
          <div className="flex items-center justify-between gap-md">
            <div>
              <h2 id="inventaris-title" className="font-headline text-headline-md text-on-surface">Manajemen Aset &amp; Inventaris Masjid</h2>
              <p className="font-body text-body-sm text-on-surface-muted">
                Pantau kondisi barang inventaris serta riwayat biaya perawatannya.
              </p>
            </div>
          </div>

          <div className="w-full overflow-x-auto bg-surface rounded-2xl border border-outline shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline bg-background">
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Nama Aset / Barang</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Lokasi &amp; Jumlah</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Kondisi</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Perawatan Terakhir</span></th>
                  <th scope="col" className="px-lg py-md text-right"><span className="font-label text-label-md text-on-surface-muted">Total Biaya Rawat</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {INVENTARIS_RINGKAS.map((item) => (
                  <tr key={item.id} className="hover:bg-background transition-colors duration-state-change">
                    <td className="px-lg py-md"><span className="font-title text-title-md text-on-surface">{item.name}</span></td>
                    <td className="px-lg py-md"><span className="font-body text-body-md text-on-surface-body">{item.location}</span></td>
                    <td className="px-lg py-md">
                      <span className={`inline-flex items-center px-sm py-xs rounded-full font-label text-label-sm ${item.condition === 'Baik' ? 'bg-primary-container text-on-primary-container' : 'bg-secondary-container text-on-secondary-container'}`}>
                        {item.condition}
                      </span>
                    </td>
                    <td className="px-lg py-md"><span className="font-body text-body-sm text-on-surface-muted tabular-nums">{item.lastCare}</span></td>
                    <td className="px-lg py-md text-right"><span className="font-label text-label-lg text-on-surface tabular-nums">{item.cost}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {modalOpen && (
        <div
          className="fixed inset-0 z-40 bg-on-background/50 flex items-center justify-center p-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tx-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-surface rounded-2xl border border-outline shadow-lg w-full max-w-md p-xl flex flex-col gap-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-sm">
              <h3 id="tx-modal-title" className="font-headline text-headline-md text-on-surface">Catat Transaksi Baru</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Tutup modal transaksi"
                className="w-8 h-8 rounded-xl bg-surface-subtle text-on-surface-body flex items-center justify-center"
              >
                <X className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-xs bg-surface-subtle p-xs rounded-xl border border-outline">
              <button
                type="button"
                onClick={() => setTxType('Pemasukan')}
                className={`py-xs rounded-md font-label text-label-sm ${
                  txType === 'Pemasukan' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-body'
                }`}
              >
                Pemasukan
              </button>
              <button
                type="button"
                onClick={() => setTxType('Pengeluaran')}
                className={`py-xs rounded-md font-label text-label-sm ${
                  txType === 'Pengeluaran' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-body'
                }`}
              >
                Pengeluaran
              </button>
            </div>

            <div className="flex flex-col gap-sm">
              <div className="flex flex-col gap-xs">
                <label htmlFor="tx-desc" className="font-label text-label-md text-on-surface">Keterangan Transaksi</label>
                <input
                  id="tx-desc"
                  type="text"
                  value={txDesc}
                  onChange={(e) => setTxDesc(e.target.value)}
                  className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-sm">
                <div className="flex flex-col gap-xs">
                  <label htmlFor="tx-pos" className="font-label text-label-md text-on-surface">Pos Dana</label>
                  <select
                    id="tx-pos"
                    value={txPos}
                    onChange={(e) => setTxPos(e.target.value)}
                    className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
                  >
                    {POS_DANA_OPTIONS.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="tx-wallet" className="font-label text-label-md text-on-surface">Dompet / Rekening</label>
                  <select
                    id="tx-wallet"
                    value={txWallet}
                    onChange={(e) => setTxWallet(e.target.value)}
                    className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
                  >
                    {WALLET_OPTIONS.map((w) => (
                      <option key={w}>{w}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <label htmlFor="tx-amount" className="font-label text-label-md text-on-surface">Nominal (Rp)</label>
                <input
                  id="tx-amount"
                  type="number"
                  value={txAmount}
                  onChange={(e) => setTxAmount(e.target.value)}
                  className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-title text-title-md tabular-nums focus:border-primary focus:ring-primary"
                />
              </div>

              <div className="bg-background rounded-xl border border-dashed border-outline-strong p-md flex items-center justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <Camera className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
                  <span className="font-body text-body-sm text-on-surface-body">Wajib foto nota (kompresi otomatis maks. 2MB)</span>
                </div>
                <label className="px-sm py-xs rounded-xl bg-surface border border-outline text-primary font-label text-label-sm cursor-pointer">
                  <span>Pilih Foto</span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    className="sr-only"
                    onChange={() => showToast('Nota dikompresi & siap dilampirkan')}
                  />
                </label>
              </div>
            </div>

            <button
              type="button"
              onClick={saveTx}
              className="w-full py-md rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change"
            >
              Simpan Transaksi
            </button>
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
    </BendaharaLayout>
  );
}
