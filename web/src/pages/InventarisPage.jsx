import { useCallback, useMemo, useRef, useState } from 'react';
import { Plus, X } from 'lucide-react';
import BendaharaLayout from '../components/BendaharaLayout.jsx';
import {
  ASSET_CATEGORIES,
  ASSET_KPI,
  INITIAL_ASSETS,
  ASSET_NEW_CATEGORIES,
} from '../data-inventaris.js';

export default function InventarisPage() {
  const [assets, setAssets] = useState(INITIAL_ASSETS);
  const [filter, setFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState(ASSET_NEW_CATEGORIES[0]);
  const [qty, setQty] = useState('');
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const rows = useMemo(
    () => (filter === 'all' ? assets : assets.filter((a) => a.category === filter)),
    [assets, filter],
  );

  const goodCount = assets.filter((a) => a.good).length;
  const repairCount = assets.filter((a) => !a.good).length;

  const toggleCondition = (code) => {
    const item = assets.find((a) => a.code === code);
    if (!item) return;
    setAssets((prev) => prev.map((a) => (a.code === code ? { ...a, good: !a.good } : a)));
    showToast(`Status ${item.name} diperbarui menjadi ${item.good ? 'Perlu Servis' : 'Baik'}.`);
  };

  const saveAsset = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedQty = qty.trim();
    if (!trimmedName || !trimmedQty) return;

    const code = 'AST-00' + (assets.length + 1);
    setAssets((prev) => [{ code, name: trimmedName, category, qty: trimmedQty, good: true }, ...prev]);
    setModalOpen(false);
    setName('');
    setCategory(ASSET_NEW_CATEGORIES[0]);
    setQty('');
    showToast(`${trimmedName} (${code}) ditambahkan ke inventaris.`);
  };

  return (
    <BendaharaLayout
      title="Inventaris & Aset Masjid"
      subtitle="Pendataan perlengkapan ibadah, elektronik, dan aset wakaf masjid."
      activeKey="inventaris"
      action={
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-xs px-md py-sm rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
          <span>Tambah Aset</span>
        </button>
      }
    >
      <main id="inventaris-aset" className="flex-1 p-page-mobile lg:p-page-desktop flex flex-col gap-2xl max-w-6xl w-full mx-auto">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-md">
          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
            <span className="font-label text-label-sm text-on-surface-muted">Total Aset Terdata</span>
            <p className="font-headline text-headline-lg text-on-surface tabular-nums">{assets.length} Jenis Aset</p>
            <span className="font-body text-body-sm text-on-surface-muted">{ASSET_KPI.totalValue}</span>
          </article>
          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
            <span className="font-label text-label-sm text-on-surface-muted">Kondisi Baik</span>
            <p className="font-headline text-headline-lg text-primary tabular-nums">{goodCount} Aset</p>
            <span className="font-body text-body-sm text-on-surface-muted">{ASSET_KPI.goodDetail}</span>
          </article>
          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
            <span className="font-label text-label-sm text-on-surface-muted">Perlu Perawatan</span>
            <p className="font-headline text-headline-lg text-on-secondary-container tabular-nums">{repairCount} Aset</p>
            <span className="font-body text-body-sm text-on-surface-muted">{ASSET_KPI.repairDetail}</span>
          </article>
        </section>

        <section className="flex flex-col gap-md">
          <div className="flex flex-wrap items-center gap-xs">
            {ASSET_CATEGORIES.map((c) => {
              const active = filter === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setFilter(c.key)}
                  className={`px-md py-xs rounded-full font-label text-label-sm ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface border border-outline text-on-surface-body'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          <div className="w-full overflow-x-auto bg-surface rounded-2xl border border-outline shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline bg-background">
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Kode</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Nama Aset</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Jumlah</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Kondisi</span></th>
                  <th scope="col" className="px-lg py-md text-right"><span className="font-label text-label-md text-on-surface-muted">Aksi</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {rows.map((a) => (
                  <tr key={a.code} className="hover:bg-background">
                    <td className="px-lg py-md"><span className="font-mono text-mono-sm text-primary">{a.code}</span></td>
                    <td className="px-lg py-md">
                      <p className="font-title text-title-md text-on-surface">{a.name}</p>
                      <p className="font-body text-body-sm text-on-surface-muted">{a.category}</p>
                    </td>
                    <td className="px-lg py-md"><span className="font-label text-label-md text-on-surface tabular-nums">{a.qty}</span></td>
                    <td className="px-lg py-md">
                      <span className={`px-sm py-xs rounded-full font-label text-label-sm ${a.good ? 'bg-primary-container text-on-primary-container' : 'bg-secondary-container text-on-secondary-container'}`}>
                        {a.good ? 'Baik' : 'Perlu Servis'}
                      </span>
                    </td>
                    <td className="px-lg py-md text-right">
                      <button
                        type="button"
                        onClick={() => toggleCondition(a.code)}
                        className="px-md py-xs rounded-xl bg-surface border border-outline text-on-surface-body hover:bg-surface-subtle font-label text-label-sm"
                      >
                        Ubah Kondisi
                      </button>
                    </td>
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
          aria-labelledby="asset-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-surface rounded-2xl border border-outline shadow-lg w-full max-w-md p-xl flex flex-col gap-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 id="asset-modal-title" className="font-headline text-headline-md text-on-surface">Tambah Data Aset</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Tutup"
                className="w-8 h-8 rounded-xl bg-surface-subtle text-on-surface-body flex items-center justify-center"
              >
                <X className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </button>
            </div>
            <form onSubmit={saveAsset} className="flex flex-col gap-md">
              <div className="flex flex-col gap-xs">
                <label htmlFor="asset-name" className="font-label text-label-md text-on-surface">Nama Barang / Aset</label>
                <input
                  id="asset-name"
                  type="text"
                  required
                  placeholder="Contoh: Proyektor Kajian"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-md"
                />
              </div>
              <div className="grid grid-cols-2 gap-md">
                <div className="flex flex-col gap-xs">
                  <label htmlFor="asset-cat" className="font-label text-label-md text-on-surface">Kategori</label>
                  <select
                    id="asset-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-md"
                  >
                    {ASSET_NEW_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="asset-qty" className="font-label text-label-md text-on-surface">Jumlah</label>
                  <input
                    id="asset-qty"
                    type="text"
                    required
                    placeholder="Contoh: 2 Unit"
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                    className="w-full px-md py-sm rounded-xl border border-outline bg-background text-on-surface font-body text-body-md"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-md rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change"
              >
                Simpan ke Inventaris
              </button>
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
    </BendaharaLayout>
  );
}
