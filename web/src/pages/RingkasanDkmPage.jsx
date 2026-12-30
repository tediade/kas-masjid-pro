import { Link } from 'react-router-dom';
import DkmLayout from '../components/DkmLayout.jsx';
import KpiGrid from '../components/dkm/KpiGrid.jsx';
import AlokasiKepatuhan from '../components/dkm/AlokasiKepatuhan.jsx';
import { RINGKASAN_PENGAJUAN, RINGKASAN_STATUS_STYLES, RINGKASAN_KPI } from '../data-ringkasan.js';

export default function RingkasanDkmPage() {
  return (
    <DkmLayout
      title="Ringkasan Eksekutif Ketua DKM"
      subtitle="Pantau kesehatan kas masjid, alokasi dana program, dan status kepatuhan audit."
      activeKey="ringkasan"
      pendingCount={RINGKASAN_KPI.antreanCount}
      notificationHref="/dkm/persetujuan"
    >
      <main id="ringkasan" className="flex-1 p-page-mobile lg:p-page-desktop flex flex-col gap-2xl max-w-6xl w-full mx-auto">
        <KpiGrid />
        <AlokasiKepatuhan />

        <section aria-labelledby="recent-dkm-title" className="flex flex-col gap-md">
          <div className="flex items-center justify-between gap-sm">
            <h2 id="recent-dkm-title" className="font-headline text-headline-md text-on-surface">Pengajuan Pengeluaran Terbaru</h2>
            <Link to="/dkm/persetujuan" className="font-label text-label-md text-primary hover:underline">Kelola Antrean →</Link>
          </div>

          <div className="w-full overflow-x-auto bg-surface rounded-2xl border border-outline shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline bg-background">
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Kode</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Keperluan</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Nominal</span></th>
                  <th scope="col" className="px-lg py-md"><span className="font-label text-label-md text-on-surface-muted">Status</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {RINGKASAN_PENGAJUAN.map((req) => {
                  const status = RINGKASAN_STATUS_STYLES[req.status];
                  return (
                    <tr key={req.id} className="hover:bg-background">
                      <td className="px-lg py-md"><span className="font-mono text-mono-sm text-primary">{req.code}</span></td>
                      <td className="px-lg py-md"><span className="font-title text-title-md text-on-surface">{req.title}</span></td>
                      <td className="px-lg py-md">
                        <span className={`font-label text-label-lg tabular-nums ${req.status === 'menunggu' ? 'text-danger' : 'text-on-surface'}`}>
                          {req.amount}
                        </span>
                      </td>
                      <td className="px-lg py-md">
                        <span className={`px-sm py-xs rounded-full font-label text-label-sm ${status.badge}`}>{status.label}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </DkmLayout>
  );
}
