import {
  HeartHandshake,
  BarChart3,
  Info,
  MapPin,
  Clock,
} from 'lucide-react';
import { LINKS, KAS_SUMMARY, PRAYER_COLUMNS } from '../data.js';

export default function Hero({ profile }) {
  const { mosqueName, mosqueDesc, capacity, address, prayerTimes } = profile;

  return (
    <section id="beranda" aria-labelledby="beranda-headline" className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-stretch">
      <div className="lg:col-span-7 bg-surface rounded-2xl border border-outline shadow-sm p-xl md:p-2xl flex flex-col justify-between gap-xl">
        <div className="flex flex-col gap-md">
          <div className="inline-flex items-center gap-xs self-start px-md py-xs rounded-full bg-primary-container text-on-primary-container">
            <span className="w-2 h-2 rounded-full bg-emerald-accent inline-block" aria-hidden="true"></span>
            <span className="font-label text-label-sm">Portal Resmi {mosqueName} Kota Baru</span>
          </div>

          <h1 id="beranda-headline" className="font-display text-display-lg-mobile md:text-display-lg text-on-surface leading-tight">
            Rumah Ibadah Nyaman, Pengelolaan Amanah &amp; Terbuka.
          </h1>

          <p className="font-body text-body-md text-on-surface-body leading-relaxed">{mosqueDesc}</p>

          <div className="flex flex-wrap items-center gap-sm pt-xs">
            <a
              href={LINKS.donasi}
              className="inline-flex items-center justify-center gap-sm px-xl py-md rounded-xl bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
            >
              <HeartHandshake className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span className="font-label text-label-lg">Salurkan Infaq</span>
            </a>
            <a
              href={LINKS.transparansi}
              className="inline-flex items-center justify-center gap-sm px-lg py-md rounded-xl bg-background border border-outline text-on-surface hover:bg-surface-subtle transition-colors duration-state-change"
            >
              <BarChart3 className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
              <span className="font-label text-label-lg">Transparansi Kas</span>
            </a>
            <a
              href={LINKS.profil}
              className="inline-flex items-center justify-center gap-xs px-lg py-md rounded-xl bg-surface border border-outline-strong text-on-surface-body hover:text-on-surface hover:bg-surface-subtle transition-colors duration-state-change"
            >
              <Info className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
              <span className="font-label text-label-md">Profil Masjid</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-md pt-lg border-t border-outline">
          <div className="flex flex-col gap-xs">
            <span className="font-title text-title-md text-on-surface tabular-nums">{capacity}</span>
            <span className="font-body text-body-sm text-on-surface-muted">Kapasitas sholat</span>
          </div>
          <div className="flex flex-col gap-xs">
            <span className="font-title text-title-md text-primary tabular-nums">{KAS_SUMMARY.saldoRingkas}</span>
            <span className="font-body text-body-sm text-on-surface-muted">Saldo kas aktif</span>
          </div>
          <div className="flex flex-col gap-xs">
            <span className="font-title text-title-md text-on-surface tabular-nums">{KAS_SUMMARY.programAktif}</span>
            <span className="font-body text-body-sm text-on-surface-muted">Sedang berjalan</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col gap-md">
        <div className="bg-surface rounded-2xl border border-outline shadow-sm overflow-hidden">
          <img
            src="/images/image_1.png"
            alt={`Tampak depan ${mosqueName} Kota Baru di pagi hari`}
            className="w-full h-52 object-cover"
          />
          <div className="p-lg flex items-center justify-between gap-sm">
            <div className="min-w-0">
              <p className="font-title text-title-md text-on-surface truncate">{mosqueName} Kota Baru</p>
              <p className="font-body text-body-sm text-on-surface-muted truncate">{address}</p>
            </div>
            <a
              href={LINKS.hubungi}
              className="inline-flex items-center gap-xs px-md py-xs rounded-xl bg-primary-container text-on-primary-container font-label text-label-sm shrink-0"
            >
              <MapPin className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
              <span>Lokasi</span>
            </a>
          </div>
        </div>

        <article className="flex-1 bg-primary-hover text-on-primary rounded-2xl shadow-sm p-lg flex flex-col justify-between gap-md">
          <div className="flex items-center justify-between gap-sm">
            <div className="flex items-center gap-xs">
              <Clock className="w-4 h-4 stroke-[1.75] text-primary-container" aria-hidden="true" />
              <span className="font-label text-label-md text-primary-container">Jadwal Sholat Hari Ini</span>
            </div>
            <span className="font-label text-label-sm text-on-primary/90 truncate">{prayerTimes.region}</span>
          </div>

          <div className="grid grid-cols-5 gap-xs text-center">
            {PRAYER_COLUMNS.map((col) => (
              <div key={col.key} className="bg-on-primary/10 rounded-xl border border-on-primary/15 py-sm px-xs flex flex-col gap-xs">
                <span className="font-label text-label-sm text-primary-container">{col.label}</span>
                <span className="font-title text-title-md text-on-primary tabular-nums">{prayerTimes[col.key]}</span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
