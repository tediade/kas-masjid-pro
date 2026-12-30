import { useState } from 'react';
import Sidebar from './dkm/Sidebar.jsx';
import DkmHeader from './dkm/DkmHeader.jsx';

export default function DkmLayout({ title, subtitle, activeKey, pendingCount, notificationHref, onNotify, badgeIcon, badgeText, hideNotifications, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen w-full flex bg-background relative">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        pendingCount={pendingCount}
        activeKey={activeKey}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <DkmHeader
          title={title}
          subtitle={subtitle}
          onOpenMobileSidebar={() => setSidebarOpen(true)}
          pendingCount={pendingCount}
          notificationHref={notificationHref}
          onNotify={onNotify}
          badgeIcon={badgeIcon}
          badgeText={badgeText}
          hideNotifications={hideNotifications}
        />

        {children}
      </div>
    </div>
  );
}
