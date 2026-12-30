import { useCallback, useMemo, useRef, useState } from 'react';
import Sidebar from '../components/dkm/Sidebar.jsx';
import DkmHeader from '../components/dkm/DkmHeader.jsx';
import BentoSummary from '../components/dkm/BentoSummary.jsx';
import ApprovalTable from '../components/dkm/ApprovalTable.jsx';
import AuditLog from '../components/dkm/AuditLog.jsx';
import NotaModal from '../components/dkm/NotaModal.jsx';
import {
  INITIAL_REQUESTS,
  INITIAL_AUDITS,
  AUDIT_BASE_COUNT,
  APPROVED_BASE_COUNT,
  DKM_USER,
  formatRupiah,
  nowStamp,
} from '../data-dkm.js';

export default function PersetujuanDkmPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [audits, setAudits] = useState(INITIAL_AUDITS);
  const [auditSeq, setAuditSeq] = useState(0);
  const [approvedCount, setApprovedCount] = useState(APPROVED_BASE_COUNT);
  const [filter, setFilter] = useState('all');
  const [nota, setNota] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const { pendingCount, pendingTotal } = useMemo(() => {
    const pending = requests.filter((r) => r.status === 'menunggu');
    return {
      pendingCount: pending.length,
      pendingTotal: pending.reduce((sum, r) => sum + r.amount, 0),
    };
  }, [requests]);

  const handleDecide = useCallback((req, isApproved) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === req.id ? { ...r, status: isApproved ? 'disetujui' : 'ditolak' } : r)),
    );

    if (isApproved) {
      setApprovedCount((c) => c + 1);
    }

    setAuditSeq((seq) => {
      const next = seq + 1;
      setAudits((prev) => [
        {
          id: `live-${next}`,
          time: nowStamp(),
          actor: `${DKM_USER.name} (Ketua DKM)`,
          type: isApproved ? 'approve' : 'void',
          badge: isApproved ? 'Disetujui' : 'Ditolak',
          detail: isApproved
            ? `Menyetujui ${req.code} (${req.shortTitle} ${formatRupiah(req.amount)})`
            : `Menolak pengajuan ${req.code} (${req.shortTitle})`,
          ip: DKM_USER.ip,
        },
        ...prev,
      ]);
      return next;
    });

    showToast(isApproved ? `${req.code} disetujui. Saldo kas diperbarui.` : `${req.code} ditolak dan dicatat di Audit Log.`);
  }, [showToast]);

  const openNota = useCallback((req) => {
    setNota({ code: req.code, desc: req.shortTitle, amt: formatRupiah(req.amount), ref: req.notaRef });
  }, []);

  const auditCount = AUDIT_BASE_COUNT + auditSeq;

  return (
    <div className="min-h-screen w-full flex bg-background relative">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        pendingCount={pendingCount}
        activeKey="persetujuan"
      />

      <div className="flex-1 flex flex-col min-w-0">
        <DkmHeader
          title="Panel Verifikator & Ketua DKM"
          subtitle="Tinjau pengajuan pengeluaran > Rp1.000.000 dan pantau rekam jejak audit kas."
          onOpenMobileSidebar={() => setSidebarOpen(true)}
          pendingCount={pendingCount}
          onNotify={() => showToast(`${pendingCount} pengajuan pengeluaran menunggu persetujuan Anda`)}
        />

        <main className="flex-1 p-page-mobile lg:p-page-desktop flex flex-col gap-2xl max-w-6xl w-full mx-auto">
          <BentoSummary
            pendingCount={pendingCount}
            pendingTotal={pendingTotal}
            approvedCount={approvedCount}
            auditCount={auditCount}
          />
          <ApprovalTable requests={requests} onOpenNota={openNota} onDecide={handleDecide} />
          <AuditLog entries={audits} filter={filter} onFilterChange={setFilter} />
        </main>
      </div>

      <NotaModal nota={nota} onClose={() => setNota(null)} />

      <div
        hidden={!toast}
        role="status"
        aria-live="polite"
        className="fixed top-16 left-1/2 -translate-x-1/2 lg:left-auto lg:right-6 lg:translate-x-0 z-50 bg-on-surface text-surface px-lg py-sm rounded-xl shadow-md font-label text-label-md max-w-[calc(100vw-2rem)] text-center"
      >
        <span>{toast}</span>
      </div>
    </div>
  );
}
