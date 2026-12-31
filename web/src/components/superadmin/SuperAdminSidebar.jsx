import { Landmark, PanelLeftClose, X, Users, QrCode, Network, BellRing, DatabaseBackup } from 'lucide-react';
import { SUPER_ADMIN_USER } from '../../data-superadmin.js';

const NAV_ITEMS = [
  { key: 'pengurus', label: 'Manajemen Pengurus', icon: Users, href: '#pengurus', active: true },
  { key: 'profil', label: 'Profil & Rekening QRIS', icon: QrCode, href: '#profil-qris' },
  { key: 'bagan', label: 'Bagan & Foto DKM', icon: Network, href: '#bagan-pengurus' },
  { key: 'notifikasi', label: 'Notifikasi Otomatis', icon: BellRing, href: '#notifikasi' },
  { key: 'backup', label: 'Keamanan & Backup', icon: DatabaseBackup, href: '#keamanan-backup' },
];

export default function SuperAdminSidebar({ open, onClose, collapsed, onToggleCollapse }) {
  return (
    <>
      <div
        hidden={!open}
        onClick={onClose}
        className="fixed inset-0 z-30 bg-on-background/50 lg:hidden"
      ></div>

      <aside
        className={`fixed inset-y-0 left-0 z-40 ${open ? 'translate-x-0' : '-translate-x-full'} lg:static lg:translate-x-0 min-h-screen ${collapsed ? 'w-20' : 'w-64'} bg-surface border-r border-outline flex flex-col justify-between shrink-0 transition-all duration-state-change`}
      >
        <div className="flex flex-col gap-lg p-lg">
          <div className="flex items-center justify-between gap-sm">
            <div className="flex items-center gap-sm min-w-0">
              <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
                <Landmark className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <p className="font-title text-title-md text-on-surface leading-tight truncate">Kas Masjid Pro</p>
                  <p className="font-label text-label-sm text-on-surface-muted truncate">Masjid Al-Ikhlas</p>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Lipat atau buka sidebar"
              className="hidden lg:flex w-8 h-8 rounded-xl bg-surface-subtle text-on-surface-body hover:text-on-surface items-center justify-center shrink-0"
            >
              <PanelLeftClose className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup menu"
              className="lg:hidden w-8 h-8 rounded-xl bg-surface-subtle text-on-surface-body hover:text-on-surface flex items-center justify-center shrink-0"
            >
              <X className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Menu Super Admin" className="flex flex-col gap-xs">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-md px-md py-sm rounded-xl transition-colors duration-state-change ${
                    item.active
                      ? 'bg-primary-container text-on-primary-container'
                      : 'text-on-surface-body hover:bg-surface-subtle hover:text-on-surface'
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[1.75] shrink-0" aria-hidden="true" />
                  {!collapsed && <span className="font-label text-label-md">{item.label}</span>}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="p-lg border-t border-outline">
          <div className="bg-background rounded-xl border border-outline p-md flex items-center gap-sm">
            <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-label text-label-md shrink-0">
              <span>{SUPER_ADMIN_USER.initials}</span>
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="font-label text-label-md text-on-surface truncate">{SUPER_ADMIN_USER.name}</p>
                <p className="font-label text-label-sm text-on-surface-muted truncate">{SUPER_ADMIN_USER.role}</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
