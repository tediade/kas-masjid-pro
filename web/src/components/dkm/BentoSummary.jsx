import { Wallet, CircleCheck, History } from 'lucide-react';
import { formatRupiah } from '../../data-dkm.js';

export default function BentoSummary({ pendingCount, pendingTotal, approvedCount, auditCount }) {
  return (
    <section id="ringkasan" aria-label="Ringkasan verifikasi DKM" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
      <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
        <div className="flex items-center justify-between gap-sm">
          <span className="font-label text-label-sm text-on-surface-muted">Menunggu Persetujuan</span>
          <span className="font-label text-label-sm bg-secondary-container text-on-secondary-container px-sm py-xs rounded-full">&gt; Rp1 Jt</span>
        </div>
        <p className="font-display text-headline-lg text-on-surface tabular-nums">{pendingCount} Pengajuan</p>
        <span className="font-body text-body-sm text-on-surface-muted tabular-nums">Total {formatRupiah(pendingTotal)}</span>
      </article>

      <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
        <div className="flex items-center justify-between gap-sm">
          <span className="font-label text-label-sm text-on-surface-muted">Saldo Kas Terverifikasi</span>
          <Wallet className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
        </div>
        <p className="font-display text-headline-lg text-primary tabular-nums">Rp128.450.000</p>
        <span className="font-body text-body-sm text-on-surface-muted tabular-nums">Belum dipotong antrean</span>
      </article>

      <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
        <div className="flex items-center justify-between gap-sm">
          <span className="font-label text-label-sm text-on-surface-muted">Disetujui Bulan Ini</span>
          <CircleCheck className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
        </div>
        <p className="font-display text-headline-lg text-on-surface tabular-nums">{approvedCount} Pengajuan</p>
        <span className="font-body text-body-sm text-on-surface-muted tabular-nums">Desember 2026</span>
      </article>

      <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
        <div className="flex items-center justify-between gap-sm">
          <span className="font-label text-label-sm text-on-surface-muted">Jurnal Audit Tercatat</span>
          <History className="w-4 h-4 stroke-[1.75] text-on-surface-body" aria-hidden="true" />
        </div>
        <p className="font-display text-headline-lg text-on-surface tabular-nums">{auditCount} Log</p>
        <span className="font-body text-body-sm text-on-surface-muted">Terkunci &amp; anti-hapus</span>
      </article>
    </section>
  );
}
