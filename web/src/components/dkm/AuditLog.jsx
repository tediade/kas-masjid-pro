import { AUDIT_BADGE_STYLES, AUDIT_FILTERS } from '../../data-dkm.js';

export default function AuditLog({ entries, filter, onFilterChange }) {
  return (
    <section id="audit-log" aria-labelledby="audit-title" className="flex flex-col gap-md">
      <div className="flex flex-wrap items-center justify-between gap-md">
        <div>
          <h2 id="audit-title" className="font-headline text-headline-md text-on-surface">Audit Log Transparan</h2>
          <p className="font-body text-body-sm text-on-surface-muted">
            Transaksi disetujui tidak dapat dihapus permanen; koreksi hanya melalui jurnal pembalik (void).
          </p>
        </div>

        <div className="flex items-center gap-xs" role="group" aria-label="Filter jenis aktivitas audit">
          {AUDIT_FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => onFilterChange(f.key)}
                className={`px-md py-xs rounded-full font-label text-label-sm ${
                  active ? 'bg-primary text-on-primary' : 'bg-surface border border-outline text-on-surface-body'
                }`}
              >
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="w-full overflow-x-auto bg-surface rounded-2xl border border-outline shadow-sm">
        <div className="w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline bg-background">
                <th scope="col" className="px-lg py-md">
                  <span className="font-label text-label-md text-on-surface-muted">Waktu</span>
                </th>
                <th scope="col" className="px-lg py-md">
                  <span className="font-label text-label-md text-on-surface-muted">Pengurus / Aktor</span>
                </th>
                <th scope="col" className="px-lg py-md">
                  <span className="font-label text-label-md text-on-surface-muted">Aksi</span>
                </th>
                <th scope="col" className="px-lg py-md">
                  <span className="font-label text-label-md text-on-surface-muted">Detail Transaksi</span>
                </th>
                <th scope="col" className="px-lg py-md text-right">
                  <span className="font-label text-label-md text-on-surface-muted">Alamat IP</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {entries
                .filter((entry) => filter === 'all' || entry.type === filter)
                .map((entry) => (
                  <tr key={entry.id} className="hover:bg-background transition-colors duration-state-change">
                    <td className="px-lg py-md">
                      <span className="font-body text-body-sm text-on-surface-muted tabular-nums">{entry.time}</span>
                    </td>
                    <td className="px-lg py-md">
                      <span className="font-label text-label-md text-on-surface">{entry.actor}</span>
                    </td>
                    <td className="px-lg py-md">
                      <span className={`inline-flex items-center px-sm py-xs rounded-full font-label text-label-sm ${AUDIT_BADGE_STYLES[entry.type]}`}>
                        {entry.badge}
                      </span>
                    </td>
                    <td className="px-lg py-md">
                      <span className="font-body text-body-md text-on-surface-body">{entry.detail}</span>
                    </td>
                    <td className="px-lg py-md text-right">
                      <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">{entry.ip}</span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
