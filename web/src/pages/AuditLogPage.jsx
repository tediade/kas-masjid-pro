import { Lock } from 'lucide-react';
import DkmLayout from '../components/DkmLayout.jsx';
import AuditLogTable from '../components/dkm/AuditLogTable.jsx';
import { AUDIT_KPI } from '../data-audit.js';

export default function AuditLogPage() {
  return (
    <DkmLayout
      title="Audit Log & Jejak Aktivitas"
      subtitle="Catatan kronologis permanen (anti-hapus) seluruh aktivitas keuangan dan persetujuan DKM."
      activeKey="audit"
      pendingCount={3}
      badgeIcon={Lock}
      badgeText="Log Terkunci"
      hideNotifications
    >
      <main id="audit-log" className="flex-1 p-page-mobile lg:p-page-desktop flex flex-col gap-2xl max-w-6xl w-full mx-auto">
        <section aria-label="Statistik audit log" className="grid grid-cols-1 sm:grid-cols-3 gap-lg">
          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
            <span className="font-label text-label-sm text-on-surface-muted">Total Jurnal Tercatat</span>
            <p className="font-headline text-headline-lg text-on-surface tabular-nums">{AUDIT_KPI.total}</p>
            <span className="font-body text-body-sm text-on-surface-muted">{AUDIT_KPI.totalDetail}</span>
          </article>
          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
            <span className="font-label text-label-sm text-on-surface-muted">Otorisasi Ketua DKM</span>
            <p className="font-headline text-headline-lg text-primary tabular-nums">{AUDIT_KPI.otorisasi}</p>
            <span className="font-body text-body-sm text-on-surface-muted">{AUDIT_KPI.otorisasiDetail}</span>
          </article>
          <article className="bg-surface rounded-2xl border border-outline shadow-sm p-lg flex flex-col gap-xs">
            <span className="font-label text-label-sm text-on-surface-muted">Jurnal Pembalik (Void)</span>
            <p className="font-headline text-headline-lg text-danger tabular-nums">{AUDIT_KPI.void}</p>
            <span className="font-body text-body-sm text-on-surface-muted">{AUDIT_KPI.voidDetail}</span>
          </article>
        </section>

        <AuditLogTable />
      </main>
    </DkmLayout>
  );
}
