import { Link } from 'react-router-dom';
import { POS_DANA, KEPATUHAN_ITEMS } from '../../data-ringkasan.js';

const BADGE_STYLES = {
  primary: 'bg-primary-container text-on-primary-container',
  secondary: 'bg-secondary-container text-on-secondary-container',
};

export default function AlokasiKepatuhan() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
      <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-md">
        <div className="flex items-center justify-between gap-sm">
          <h2 className="font-headline text-headline-md text-on-surface">Alokasi Saldo per Pos Dana</h2>
          <span className="font-label text-label-sm text-on-surface-muted">4 Pos Aktif</span>
        </div>

        <div className="flex flex-col gap-md">
          {POS_DANA.map((pos) => (
            <div key={pos.id} className="flex flex-col gap-xs">
              <div className="flex items-center justify-between text-body-md">
                <span className="font-label text-label-md text-on-surface">{pos.label}</span>
                <span className="font-title text-title-md text-on-surface tabular-nums">{pos.amount}</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-subtle overflow-hidden">
                <div className={`h-full rounded-full ${pos.bar} ${pos.width}`}></div>
              </div>
            </div>
          ))}
        </div>
      </article>

      <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col justify-between gap-md">
        <div className="flex flex-col gap-md">
          <div className="flex items-center justify-between gap-sm">
            <h2 className="font-headline text-headline-md text-on-surface">Kepatuhan &amp; Pengawasan DKM</h2>
            <span className="px-sm py-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">Sehat</span>
          </div>

          <div className="divide-y divide-outline">
            {KEPATUHAN_ITEMS.map((item) => (
              <div key={item.id} className="py-sm flex items-center justify-between gap-sm">
                <span className="font-body text-body-md text-on-surface-body">{item.label}</span>
                <span className={`px-sm py-xs rounded-full font-label text-label-sm ${BADGE_STYLES[item.variant]}`}>{item.badge}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-sm pt-sm border-t border-outline">
          <Link
            to="/dkm/audit-log"
            className="px-lg py-sm rounded-xl bg-background border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-md"
          >
            Buka Audit Log Lengkap
          </Link>
          <Link to="/dkm/terbitkan-lpj" className="px-lg py-sm rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md">
            Terbitkan LPJ Resmi
          </Link>
        </div>
      </article>
    </section>
  );
}
