import { useState } from 'react';
import BendaharaSidebar from './bendahara/BendaharaSidebar.jsx';
import BendaharaHeader from './bendahara/BendaharaHeader.jsx';

export default function BendaharaLayout({ title, subtitle, activeKey, badgeText, action, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen w-full flex bg-background relative">
      <BendaharaSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        activeKey={activeKey}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <BendaharaHeader
          title={title}
          subtitle={subtitle}
          onOpenMobileSidebar={() => setSidebarOpen(true)}
          badgeText={badgeText}
          action={action}
        />
        {children}
      </div>
    </div>
  );
}
