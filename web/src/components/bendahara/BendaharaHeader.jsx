import { Menu, ShieldCheck } from 'lucide-react';

export default function BendaharaHeader({ title, subtitle, onOpenMobileSidebar, badgeText = 'Limit Mandiri < Rp1 Jt', action }) {
  return (
    <header className="sticky top-0 z-20 bg-surface border-b border-outline px-page-mobile lg:px-page-desktop py-md flex flex-wrap items-center justify-between gap-sm lg:gap-lg">
      <div className="flex items-center gap-sm min-w-0 flex-1">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Buka menu navigasi"
          className="lg:hidden w-9 h-9 rounded-xl bg-surface-subtle text-on-surface-body hover:text-on-surface flex items-center justify-center shrink-0"
        >
          <Menu className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
        </button>
        <div className="min-w-0">
          <h1 className="font-headline text-headline-md text-on-surface truncate">{title}</h1>
          <p className="font-body text-body-sm text-on-surface-muted hidden sm:block">{subtitle}</p>
        </div>
      </div>

      {action || (
        <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
          <span>{badgeText}</span>
        </span>
      )}
    </header>
  );
}
