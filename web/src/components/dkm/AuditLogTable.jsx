import { useMemo, useState } from 'react';
import {
  AUDIT_ENTRIES,
  AUDIT_FILTER_TYPES,
  AUDIT_CATEGORY_META,
} from '../../data-audit.js';

export default function AuditLogTable() {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AUDIT_ENTRIES.filter((entry) => {
      const matchType = filter === 'all' || entry.type === filter;
      if (!matchType) return false;
      if (!q) return true;
      const haystack = `${entry.actor} ${entry.activity} ${entry.time} ${entry.ip} ${entry.hash}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, query]);

  return (
    <section aria-labelledby="audit-table-title" className="flex flex-col gap-md">
      <div className="flex flex-wrap items-center justify-between gap-md">
        <div className="flex flex-wrap items-center gap-xs">
          {AUDIT_FILTER_TYPES.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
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
        <div className="w-full sm:w-72">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari aktor, kode, atau aktivitas..."
            aria-label="Cari log audit"
            className="w-full px-md py-sm rounded-xl border border-outline bg-surface font-body text-body-sm text-on-surface focus:border-primary focus:ring-primary"
          />
        </div>
      </div>

      <h2 id="audit-table-title" className="sr-only">Tabel Audit Log DKM</h2>
      <div className="w-full overflow-x-auto bg-surface rounded-2xl border border-outline shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-outline bg-background">
              <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Waktu</span></th>
              <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Aktor</span></th>
              <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Kategori</span></th>
              <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Aktivitas &amp; Referensi</span></th>
              <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Alamat IP</span></th>
              <th scope="col" className="px-lg py-md text-right"><span className="font-label text-label-md text-on-surface-muted">Integritas</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-lg py-xl text-center font-body text-body-sm text-on-surface-muted">
                  Tidak ada log yang cocok dengan filter atau pencarian.
                </td>
              </tr>
            ) : (
              rows.map((entry) => {
                const meta = AUDIT_CATEGORY_META[entry.type];
                return (
                  <tr key={entry.id} className="hover:bg-background">
                    <td className="px-lg py-md"><span className="font-body text-body-sm text-on-surface-muted tabular-nums">{entry.time}</span></td>
                    <td className="px-lg py-md"><span className="font-label text-label-md text-on-surface">{entry.actor}</span></td>
                    <td className="px-lg py-md"><span className={`px-sm py-xs rounded-full font-label text-label-sm ${meta.badge}`}>{meta.label}</span></td>
                    <td className="px-lg py-md"><span className="font-body text-body-md text-on-surface-body">{entry.activity}</span></td>
                    <td className="px-lg py-md"><span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">{entry.ip}</span></td>
                    <td className="px-lg py-md text-right"><span className="font-mono text-mono-sm text-primary">{entry.hash}</span></td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
