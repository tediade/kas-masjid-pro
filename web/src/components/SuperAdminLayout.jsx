import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import SuperAdminSidebar from './superadmin/SuperAdminSidebar.jsx';
import DkmHeader from './dkm/DkmHeader.jsx';

export default function SuperAdminLayout({ title, subtitle, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen w-full flex bg-background relative">
      <SuperAdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <DkmHeader
          title={title}
          subtitle={subtitle}
          onOpenMobileSidebar={() => setSidebarOpen(true)}
          badgeIcon={ShieldCheck}
          badgeText="Proteksi Keamanan Aktif"
          hideNotifications
        />
        {children}
      </div>
    </div>
  );
}
