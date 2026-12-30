import { Link } from 'react-router-dom';
import { Wallet, TrendingUp, FileCheck } from 'lucide-react';
import { RINGKASAN_KPI } from '../../data-ringkasan.js';

export default function KpiGrid() {
  return (
    <section aria-label="Indikator kesehatan kas DKM" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
      <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
        <div className="flex items-center justify-between gap-sm">
          <span className="font-label text-label-sm text-on-surface-muted">Saldo Kas Terverifikasi</span>
          <Wallet className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
        </div>
        <p className="font-headline text-headline-lg text-primary tabular-nums">{RINGKASAN_KPI.saldo}</p>
        <span className="font-body text-body-sm text-on-surface-muted">Cocok dengan mutasi BSI</span>
      </article>

      <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
        <div className="flex items-center justify-between gap-sm">
          <span className="font-label text-label-sm text-on-surface-muted">Surplus Bersih Des 2026</span>
          <TrendingUp className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
        </div>
        <p className="font-headline text-headline-lg text-on-surface tabular-nums">{RINGKASAN_KPI.surplus}</p>
        <span className="font-body text-body-sm text-on-surface-muted tabular-nums">{RINGKASAN_KPI.surplusDetail}</span>
      </article>

      <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
        <div className="flex items-center justify-between gap-sm">
          <span className="font-label text-label-sm text-on-surface-muted">Antrean Persetujuan</span>
          <span className="px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">Perlu Aksi</span>
        </div>
        <p className="font-headline text-headline-lg text-on-surface tabular-nums">{RINGKASAN_KPI.antreanCount} Pengajuan</p>
        <Link to="/dkm/persetujuan" className="font-label text-label-sm text-primary hover:underline">
          Tinjau {RINGKASAN_KPI.antreanTotal} →
        </Link>
      </article>

      <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
        <div className="flex items-center justify-between gap-sm">
          <span className="font-label text-label-sm text-on-surface-muted">Status LPJ Bulanan</span>
          <FileCheck className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
        </div>
        <p className="font-headline text-headline-lg text-on-surface">Siap Terbit</p>
        <Link to="/dkm/terbitkan-lpj" className="font-label text-label-sm text-primary hover:underline">Terbitkan LPJ Des 2026 →</Link>
      </article>
    </section>
  );
}
