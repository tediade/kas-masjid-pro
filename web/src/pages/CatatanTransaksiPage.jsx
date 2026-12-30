import { useCallback, useMemo, useRef, useState } from 'react';
import { Save } from 'lucide-react';
import BendaharaLayout from '../components/BendaharaLayout.jsx';
import {
  TRANSAKSI_KPI,
  POS_DANA,
  INITIAL_TRANSACTIONS,
  STATUS_STYLES,
  todayId,
  formatSignedAmount,
} from '../data-bendahara.js';

const FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'in', label: 'Pemasukan' },
  { key: 'out', label: 'Pengeluaran' },
];

export default function CatatanTransaksiPage() {
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [filter, setFilter] = useState('all');
  const [type, setType] = useState('in');
  const [pot, setPot] = useState(POS_DANA[0]);
  const [amount, setAmount] = useState('');
  const [ref, setRef] = useState('');
  const [desc, setDesc] = useState('');
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const rows = useMemo(
    () => transactions.filter((tx) => filter === 'all' || tx.type === filter),
    [transactions, filter],
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericAmount = Number(amount || 0);
    if (!numericAmount || !ref.trim() || !desc.trim()) return;

    const needsApproval = type === 'out' && numericAmount >= 1000000;
    const newTx = {
      id: `tx-${Date.now()}`,
      date: todayId(),
      type,
      desc: desc.trim(),
      pot,
      ref: ref.trim(),
      amount: numericAmount,
      status: needsApproval ? 'Menunggu DKM' : 'Tercatat',
    };

    setTransactions((prev) => [newTx, ...prev]);
    setType('in');
    setPot(POS_DANA[0]);
    setAmount('');
    setRef('');
    setDesc('');
    showToast(
      needsApproval
        ? 'Pengeluaran >= Rp1 Jt dikirim ke antrean persetujuan Ketua DKM.'
        : 'Transaksi berhasil dicatat ke Buku Kas.',
    );
  };

  return (
    <BendaharaLayout
      title="Catatan Transaksi Kas"
      subtitle="Input pemasukan kotak amal maupun pengeluaran operasional beserta lampiran bukti nota."
      activeKey="catat"
    >
      <main id="catatan" className="flex-1 p-page-mobile lg:p-page-desktop flex flex-col gap-2xl max-w-6xl w-full mx-auto">
        <section aria-label="Ringkasan transaksi bulan ini" className="grid grid-cols-1 md:grid-cols-3 gap-md">
          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
            <span className="font-label text-label-sm text-on-surface-muted">Total Pemasukan Des 2026</span>
            <p className="font-headline text-headline-lg text-primary tabular-nums">{TRANSAKSI_KPI.masuk}</p>
            <span className="font-body text-body-sm text-on-surface-muted">Kotak amal, QRIS &amp; transfer</span>
          </article>
          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
            <span className="font-label text-label-sm text-on-surface-muted">Total Pengeluaran Des 2026</span>
            <p className="font-headline text-headline-lg text-danger tabular-nums">{TRANSAKSI_KPI.keluar}</p>
            <span className="font-body text-body-sm text-on-surface-muted">Seluruhnya berlampiran nota</span>
          </article>
          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
            <span className="font-label text-label-sm text-on-surface-muted">Menunggu Persetujuan DKM</span>
            <p className="font-headline text-headline-lg text-on-secondary-container tabular-nums">{TRANSAKSI_KPI.pending}</p>
            <span className="font-body text-body-sm text-on-surface-muted">Nominal ≥ Rp1.000.000</span>
          </article>
        </section>

        <section aria-labelledby="form-tx-title" className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-md">
          <div className="flex items-center justify-between gap-sm">
            <h2 id="form-tx-title" className="font-headline text-headline-md text-on-surface">Catat Mutasi Baru</h2>
            <span className="font-label text-label-sm text-on-surface-muted">Otomatis masuk Buku Kas</span>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md items-end">
            <div className="flex flex-col gap-xs">
              <label htmlFor="tx-type" className="font-label text-label-md text-on-surface">Jenis Mutasi</label>
              <select
                id="tx-type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
              >
                <option value="in">Pemasukan (+)</option>
                <option value="out">Pengeluaran (-)</option>
              </select>
            </div>
            <div className="flex flex-col gap-xs">
              <label htmlFor="tx-pot" className="font-label text-label-md text-on-surface">Pos Dana</label>
              <select
                id="tx-pot"
                value={pot}
                onChange={(e) => setPot(e.target.value)}
                className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
              >
                {POS_DANA.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-xs">
              <label htmlFor="tx-amount" className="font-label text-label-md text-on-surface">Nominal (Rp)</label>
              <input
                id="tx-amount"
                type="number"
                min="1000"
                required
                placeholder="Contoh: 450000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-md tabular-nums focus:border-primary focus:ring-primary"
              />
            </div>
            <div className="flex flex-col gap-xs">
              <label htmlFor="tx-ref" className="font-label text-label-md text-on-surface">No. Nota / Kwitansi</label>
              <input
                id="tx-ref"
                type="text"
                required
                placeholder="Contoh: NOTA-2612-19"
                value={ref}
                onChange={(e) => setRef(e.target.value)}
                className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-mono text-mono-sm focus:border-primary focus:ring-primary"
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-3 flex flex-col gap-xs">
              <label htmlFor="tx-desc" className="font-label text-label-md text-on-surface">Keterangan Transaksi</label>
              <input
                id="tx-desc"
                type="text"
                required
                placeholder="Contoh: Infaq Kotak Amal Jumat atau Pembelian Lampu LED Mihrab"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
              />
            </div>
            <button
              type="submit"
              className="w-full px-lg py-sm rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change inline-flex items-center justify-center gap-xs"
            >
              <Save className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span>Simpan Mutasi</span>
            </button>
          </form>
        </section>

        <section aria-labelledby="ledger-title" className="flex flex-col gap-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-sm">
            <h2 id="ledger-title" className="font-headline text-headline-md text-on-surface">Buku Kas Bulan Desember 2026</h2>
            <div className="flex flex-wrap items-center gap-xs">
              {FILTERS.map((f) => {
                const active = filter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setFilter(f.key)}
                    className={`px-md py-xs rounded-full font-label text-label-sm ${
                      active ? 'bg-primary text-on-primary' : 'bg-surface border border-outline text-on-surface-body'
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
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Keterangan &amp; Pos Dana</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Bukti</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Nominal</span></th>
                  <th scope="col" className="px-lg py-md text-right"><span className="font-label text-label-md text-on-surface-muted">Status</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {rows.map((tx) => (
                  <tr key={tx.id} className="hover:bg-background">
                    <td className="px-lg py-md"><span className="font-body text-body-sm text-on-surface-muted tabular-nums">{tx.date}</span></td>
                    <td className="px-lg py-md">
                      <p className="font-title text-title-md text-on-surface">{tx.desc}</p>
                      <p className="font-body text-body-sm text-on-surface-muted">{tx.pot}</p>
                    </td>
                    <td className="px-lg py-md"><span className="font-mono text-mono-sm text-primary">{tx.ref}</span></td>
                    <td className="px-lg py-md">
                      <span className={`font-label text-label-lg tabular-nums ${tx.type === 'in' ? 'text-primary' : 'text-danger'}`}>
                        {formatSignedAmount(tx.type, tx.amount)}
                      </span>
                    </td>
                    <td className="px-lg py-md text-right">
                      <span className={`px-sm py-xs rounded-full font-label text-label-sm ${STATUS_STYLES[tx.status]}`}>{tx.status}</span>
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
    </BendaharaLayout>
  );
}
