import { Home, BarChart3, HeartHandshake, Landmark } from 'lucide-react';
import { LINKS } from '../data.js';

const ITEMS = [
  { label: 'Beranda', href: LINKS.beranda, icon: Home, active: true },
  { label: 'Kas', href: LINKS.transparansi, icon: BarChart3 },
  { label: 'Donasi', href: LINKS.donasi, icon: HeartHandshake },
  { label: 'Profil', href: LINKS.profil, icon: Landmark },
];

export default function BottomNav() {
  return (
    <nav aria-label="Navigasi utama jamaah" className="md:hidden fixed bottom-0 left-0 right-0 w-full z-30 bg-surface border-t border-outline px-md py-sm grid grid-cols-4 gap-xs">
      {ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            className={`flex flex-col items-center justify-center gap-xs py-xs rounded-xl ${
              item.active ? 'text-primary' : 'text-on-surface-muted hover:text-on-surface'
            }`}
          >
            <Icon className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
            <span className="font-label text-label-sm">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
