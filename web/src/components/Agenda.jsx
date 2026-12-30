import { AGENDA } from '../data.js';

const BADGE_STYLES = {
  primary: 'bg-primary-container text-on-primary-container',
  secondary: 'bg-secondary-container text-on-secondary-container',
};

export default function Agenda() {
  return (
    <section id="kegiatan" aria-labelledby="kegiatan-title" className="flex flex-col gap-md">
      <div>
        <h2 id="kegiatan-title" className="font-headline text-headline-md text-on-surface">
          Agenda Kajian &amp; Kegiatan Pekan Ini
        </h2>
        <p className="font-body text-body-sm text-on-surface-muted">
          Terbuka untuk seluruh jamaah dan keluarga di lingkungan Kota Baru.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        {AGENDA.map((item) => (
          <article key={item.id} className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-sm">
            <span className={`self-start px-sm py-xs rounded-full font-label text-label-sm tabular-nums ${BADGE_STYLES[item.variant]}`}>
              {item.schedule}
            </span>
            <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
            <p className="font-body text-body-sm text-on-surface-muted">{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
