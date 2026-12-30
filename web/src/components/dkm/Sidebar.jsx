import { Landmark, PanelLeftClose, X, LayoutDashboard, SquareCheck, ShieldAlert, FileCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DKM_USER } from '../../data-dkm.js';

const NAV_ITEMS = [
  { key: 'ringkasan', label: 'Ringkasan DKM', icon: LayoutDashboard, to: '/dkm' },
  { key: 'persetujuan', label: 'Persetujuan', icon: SquareCheck, to: '/dkm/persetujuan', badge: true },
  { key: 'audit', label: 'Audit Log', icon: ShieldAlert, to: '/dkm/audit-log' },
  { key: 'lpj', label: 'Terbitkan LPJ', icon: FileCheck, to: '/dkm/terbitkan-lpj' },
];

export default function Sidebar({ open, onClose, collapsed, onToggleCollapse, pendingCount, activeKey }) {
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

          <nav aria-label="Menu Ketua DKM" className="flex flex-col gap-xs">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const content = (
                <>
                  <div className="flex items-center gap-md min-w-0">
                    <Icon className="w-4 h-4 stroke-[1.75] shrink-0" aria-hidden="true" />
                    {!collapsed && <span className="font-label text-label-md truncate">{item.label}</span>}
                  </div>
                  {item.badge && !collapsed && (
                    <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-xs rounded-full bg-primary text-on-primary font-label text-label-sm tabular-nums">
                      {pendingCount}
                    </span>
                  )}
                </>
              );

              return (
                <Link
                  key={item.key}
                  to={{ pathname: item.to, hash: item.hash }}
                  onClick={onClose}
                  className={`flex items-center ${item.badge ? 'justify-between gap-sm' : ''} px-md py-sm rounded-xl transition-colors duration-state-change ${
                    activeKey === item.key
                      ? 'bg-primary-container text-on-primary-container'
                      : 'text-on-surface-body hover:bg-surface-subtle hover:text-on-surface'
                  }`}
                >
                  {content}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-lg border-t border-outline">
          <div className="bg-background rounded-xl border border-outline p-md flex items-center gap-sm">
            <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-label text-label-md shrink-0">
              <span>{DKM_USER.initials}</span>
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="font-label text-label-md text-on-surface truncate">{DKM_USER.name}</p>
                <p className="font-label text-label-sm text-on-surface-muted truncate">{DKM_USER.role}</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
