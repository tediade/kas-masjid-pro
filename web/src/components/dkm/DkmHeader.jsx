import { Menu, Bell, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DKM_USER } from '../../data-dkm.js';

export default function DkmHeader({ title, subtitle, onOpenMobileSidebar, pendingCount, onNotify, notificationHref, badgeIcon: BadgeIcon = ShieldCheck, badgeText = DKM_USER.roleBadge, hideNotifications = false }) {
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

      <div className="flex items-center gap-sm lg:gap-md shrink-0">
        {!hideNotifications && (notificationHref ? (
          <Link
            to={notificationHref}
            aria-label={`${pendingCount} pengajuan menunggu persetujuan`}
            className="relative w-10 h-10 rounded-xl bg-surface border border-outline text-on-surface-body hover:bg-surface-subtle flex items-center justify-center transition-colors duration-state-change"
          >
            <Bell className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-xs rounded-full bg-danger text-on-danger font-label text-label-sm tabular-nums"
            >
              {pendingCount}
            </span>
          </Link>
        ) : (
          <button
            type="button"
            onClick={onNotify}
            aria-label="Notifikasi pengajuan baru"
            className="relative w-10 h-10 rounded-xl bg-surface border border-outline text-on-surface-body hover:bg-surface-subtle flex items-center justify-center transition-colors duration-state-change"
          >
            <Bell className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-xs rounded-full bg-danger text-on-danger font-label text-label-sm tabular-nums"
            >
              {pendingCount}
            </span>
          </button>
        ))}

        <span role="status" className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-primary-container text-on-primary-container">
          <BadgeIcon className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
          <span className="font-label text-label-sm">{badgeText}</span>
        </span>
      </div>
    </header>
  );
}
