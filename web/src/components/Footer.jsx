import { Landmark, LogIn } from 'lucide-react';
import { LINKS } from '../data.js';

const FOOTER_LINKS = [
  { label: 'Transparansi Kas', href: LINKS.transparansi },
  { label: 'Donasi Online', href: LINKS.donasi },
  { label: 'Profil & Kontak', href: LINKS.profil },
];

export default function Footer({ mosqueName, address }) {
  return (
    <footer className="bg-surface border-t border-outline pb-20 md:pb-0">
      <div className="w-full max-w-5xl mx-auto px-page-mobile md:px-page-desktop py-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-lg">
        <div className="flex flex-col gap-xs">
          <div className="flex items-center gap-sm">
            <div className="w-7 h-7 rounded-lg bg-primary-container text-primary flex items-center justify-center shrink-0">
              <Landmark className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </div>
            <span className="font-title text-title-md text-on-surface">DKM {mosqueName}</span>
          </div>
          <p className="font-body text-body-sm text-on-surface-muted">{address} • Portal Transparansi Kas Masjid Pro</p>
        </div>

        <div className="flex flex-wrap items-center gap-md">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-label text-label-sm text-on-surface-body hover:text-primary transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
          <a href={LINKS.login} className="inline-flex items-center gap-xs font-label text-label-sm text-primary hover:underline">
            <LogIn className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
            <span>Login Pengurus</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
