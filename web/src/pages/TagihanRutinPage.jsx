import { useCallback, useRef, useState } from 'react';
import BendaharaLayout from '../components/BendaharaLayout.jsx';
import { INITIAL_BILLS, BILL_KPI, formatRupiahTagihan } from '../data-tagihan.js';

export default function TagihanRutinPage() {
  const [bills, setBills] = useState(INITIAL_BILLS);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const paidItems = bills.filter((b) => b.paid);
  const unpaidItems = bills.filter((b) => !b.paid);
  const paidSum = paidItems.reduce((s, b) => s + b.amount, 0);
  const unpaidSum = unpaidItems.reduce((s, b) => s + b.amount, 0);

  const payBill = (id) => {
    const bill = bills.find((b) => b.id === id);
    if (!bill) return;
    setBills((prev) => prev.map((b) => (b.id === id ? { ...b, paid: true } : b)));
    showToast(`${bill.name} ditandai lunas dan dicatat ke Kas Operasional.`);
  };

  return (
    <BendaharaLayout
      title="Tagihan Rutin & Operasional"
      subtitle="Pantau kewajiban utilitas dan honor bulanan agar tidak melewati jatuh tempo."
      activeKey="tagihan"
      action={
        <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm shrink-0">
          {unpaidItems.length} Jatuh Tempo
        </span>
      }
    >
      <main id="tagihan-rutin" className="flex-1 p-page-mobile lg:p-page-desktop flex flex-col gap-2xl max-w-6xl w-full mx-auto">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-md">
          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
            <span className="font-label text-label-sm text-on-surface-muted">Estimasi Tagihan Des 2026</span>
            <p className="font-headline text-headline-lg text-on-surface tabular-nums">{BILL_KPI.estimate}</p>
            <span className="font-body text-body-sm text-on-surface-muted">{BILL_KPI.estimateDetail}</span>
          </article>
          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
            <span className="font-label text-label-sm text-on-surface-muted">Sudah Dibayar</span>
            <p className="font-headline text-headline-lg text-primary tabular-nums">{formatRupiahTagihan(paidSum)}</p>
            <span className="font-body text-body-sm text-on-surface-muted">
              {paidItems.length} dari {bills.length} tagihan lunas
            </span>
          </article>
          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
            <span className="font-label text-label-sm text-on-surface-muted">Belum Dibayar</span>
            <p className="font-headline text-headline-lg text-on-secondary-container tabular-nums">{formatRupiahTagihan(unpaidSum)}</p>
            <span className="font-body text-body-sm text-on-surface-muted">
              {unpaidItems.length} tagihan menunggu bayar
            </span>
          </article>
        </section>

        <section aria-labelledby="bills-list-title" className="flex flex-col gap-md">
          <h2 id="bills-list-title" className="font-headline text-headline-md text-on-surface">Jadwal Tagihan Bulan Ini</h2>
          <div className="w-full overflow-x-auto bg-surface rounded-2xl border border-outline shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline bg-background">
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Tagihan</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Jatuh Tempo</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Nominal</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Status</span></th>
                  <th scope="col" className="px-lg py-md text-right"><span className="font-label text-label-md text-on-surface-muted">Aksi</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {bills.map((b) => (
                  <tr key={b.id} className="hover:bg-background">
                    <td className="px-lg py-md">
                      <p className="font-title text-title-md text-on-surface">{b.name}</p>
                      <p className="font-body text-body-sm text-on-surface-muted">{b.category}</p>
                    </td>
                    <td className="px-lg py-md"><span className="font-body text-body-sm text-on-surface-body tabular-nums">{b.due}</span></td>
                    <td className="px-lg py-md"><span className="font-label text-label-lg text-on-surface tabular-nums">{formatRupiahTagihan(b.amount)}</span></td>
                    <td className="px-lg py-md">
                      <span className={`px-sm py-xs rounded-full font-label text-label-sm ${b.paid ? 'bg-primary-container text-on-primary-container' : 'bg-secondary-container text-on-secondary-container'}`}>
                        {b.paid ? 'Lunas' : 'Belum Dibayar'}
                      </span>
                    </td>
                    <td className="px-lg py-md text-right">
                      {b.paid ? (
                        <span className="font-label text-label-sm text-on-surface-muted">Tercatat di Kas</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => payBill(b.id)}
                          className="px-md py-xs rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-sm transition-colors duration-state-change"
                        >
                          Bayar &amp; Catat
                        </button>
                      )}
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
