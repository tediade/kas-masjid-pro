import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { LINKS, KAS_SUMMARY, PROGRAMS } from '../data.js';

const TAG_STYLES = {
  primary: 'bg-primary-container text-on-primary-container',
  secondary: 'bg-secondary-container text-on-secondary-container',
};

export default function KasProgram() {
  return (
    <section id="transparansi" aria-labelledby="kas-program-title" className="flex flex-col gap-md">
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <div>
          <h2 id="kas-program-title" className="font-headline text-headline-md text-on-surface">
            Transparansi Kas &amp; Program Unggulan
          </h2>
          <p className="font-body text-body-sm text-on-surface-muted">
            Laporan dana umat real-time dan program pembangunan yang sedang berjalan.
          </p>
        </div>
        <a href={LINKS.transparansi} className="inline-flex items-center gap-xs font-label text-label-md text-primary hover:underline">
          <span>Lihat Laporan Kas Lengkap</span>
          <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <article className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-sm text-primary">Total Saldo Kas Terverifikasi</span>
            <p className="font-headline text-headline-lg text-on-surface tabular-nums">{KAS_SUMMARY.saldo}</p>
            <p className="font-body text-body-sm text-on-surface-muted">
              Diperbarui otomatis setiap transaksi diverifikasi oleh Bendahara &amp; Ketua DKM.
            </p>
          </div>
          <div className="pt-md border-t border-outline flex items-center justify-between text-body-sm">
            <span className="font-body text-body-sm text-on-surface-body">Masuk Bulan Ini</span>
            <span className="font-title text-title-md text-primary tabular-nums">{KAS_SUMMARY.masukBulanIni}</span>
          </div>
        </article>

        {PROGRAMS.map((program) => (
          <article key={program.id} className="bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col justify-between gap-md">
            <div className="flex flex-col gap-sm">
              <div className="flex items-center justify-between gap-sm">
                <span className={`px-sm py-xs rounded-full font-label text-label-sm ${TAG_STYLES[program.tagVariant]}`}>
                  {program.tag}
                </span>
                <span className={`font-label text-label-sm tabular-nums ${program.tagVariant === 'secondary' ? 'text-secondary' : 'text-primary'}`}>
                  {program.percent}%
                </span>
              </div>
              <h3 className="font-title text-title-md text-on-surface">{program.title}</h3>
              <div className="w-full h-2 rounded-full bg-surface-subtle overflow-hidden">
                <div className={`h-full rounded-full ${program.barWidth} ${program.tagVariant === 'secondary' ? 'bg-amber-accent' : 'bg-primary'}`}></div>
              </div>
              <p className="font-body text-body-sm text-on-surface-muted tabular-nums">{program.progress}</p>
            </div>
            <a href={LINKS.donasi} className="self-start inline-flex items-center gap-xs font-label text-label-md text-primary hover:underline">
              <span>Infaq Program Ini</span>
              <ArrowUpRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
