import { Landmark, ShieldCheck, LogIn } from 'lucide-react';
import { LINKS } from '../data.js';

const NAV_ITEMS = [
  { label: 'Beranda', href: LINKS.beranda, active: true },
  { label: 'Transparansi Kas', href: LINKS.transparansi },
  { label: 'Kegiatan', href: LINKS.kegiatan },
  { label: 'Donasi', href: LINKS.donasi },
  { label: 'Profil & Kontak', href: LINKS.profil },
];

export default function Navbar({ mosqueName }) {
  return (
    <header className="sticky top-0 z-20 bg-surface border-b border-outline">
      <div className="w-full max-w-5xl mx-auto px-page-mobile md:px-page-desktop py-md flex items-center justify-between gap-sm">
        <a href={LINKS.beranda} className="flex items-center gap-sm min-w-0">
          <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
            <Landmark className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-title text-title-md text-on-surface leading-tight truncate">{mosqueName}</p>
            <p className="font-label text-label-sm text-on-surface-muted truncate">Portal Resmi Jamaah</p>
          </div>
        </a>

        <nav aria-label="Navigasi desktop jamaah" className="hidden md:flex items-center gap-lg">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={
                item.active
                  ? 'font-label text-label-md text-primary'
                  : 'font-label text-label-md text-on-surface-body hover:text-on-surface transition-colors duration-state-change'
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-sm shrink-0">
          <span
            role="status"
            className="hidden lg:inline-flex items-center gap-xs px-sm py-xs rounded-full bg-primary-container text-on-primary-container shrink-0"
          >
            <ShieldCheck className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
            <span className="font-label text-label-sm">Terverifikasi DKM</span>
          </span>
          <a
            href={LINKS.login}
            className="inline-flex items-center gap-xs px-md py-sm rounded-xl bg-surface border border-outline-strong text-on-surface hover:bg-surface-subtle transition-colors duration-state-change shrink-0"
          >
            <LogIn className="w-4 h-4 stroke-[1.75] text-primary" aria-hidden="true" />
            <span className="font-label text-label-md">Login Pengurus</span>
          </a>
        </div>
      </div>
    </header>
  );
}
