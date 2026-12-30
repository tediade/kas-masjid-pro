import { formatRupiah } from '../../data-dkm.js';

const STATUS_STYLES = {
  menunggu: 'bg-secondary-container text-on-secondary-container',
  disetujui: 'bg-primary-container text-on-primary-container',
  ditolak: 'bg-danger-container text-on-danger-container',
};

const STATUS_LABELS = {
  menunggu: 'Menunggu',
  disetujui: 'Disetujui',
  ditolak: 'Ditolak',
};

export default function ApprovalTable({ requests, onOpenNota, onDecide }) {
  return (
    <section id="antrean" aria-labelledby="antrean-title" className="flex flex-col gap-md">
      <div className="flex items-center justify-between gap-md">
        <div>
          <h2 id="antrean-title" className="font-headline text-headline-md text-on-surface">Antrean Persetujuan Pengeluaran</h2>
          <p className="font-body text-body-sm text-on-surface-muted">Saldo kas baru terpotong setelah Anda menekan Setujui.</p>
        </div>
      </div>

      <div className="w-full overflow-x-auto bg-surface rounded-2xl border border-outline shadow-sm">
        <div className="w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline bg-background">
                <th scope="col" className="px-lg py-md">
                  <span className="font-label text-label-md text-on-surface-muted">Tanggal &amp; Kode</span>
                </th>
                <th scope="col" className="px-lg py-md">
                  <span className="font-label text-label-md text-on-surface-muted">Keperluan &amp; Pos Dana</span>
                </th>
                <th scope="col" className="px-lg py-md">
                  <span className="font-label text-label-md text-on-surface-muted">Pengaju</span>
                </th>
                <th scope="col" className="px-lg py-md text-right">
                  <span className="font-label text-label-md text-on-surface-muted">Nominal</span>
                </th>
                <th scope="col" className="px-lg py-md">
                  <span className="font-label text-label-md text-on-surface-muted">Status</span>
                </th>
                <th scope="col" className="px-lg py-md text-right">
                  <span className="font-label text-label-md text-on-surface-muted">Tindakan</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {requests.map((req) => (
                <tr key={req.id} className="hover:bg-background transition-colors duration-state-change">
                  <td className="px-lg py-md">
                    <p className="font-mono text-mono-sm text-on-surface">{req.code}</p>
                    <p className="font-body text-body-sm text-on-surface-muted tabular-nums">{req.date}</p>
                  </td>
                  <td className="px-lg py-md">
                    <p className="font-title text-title-md text-on-surface">{req.title}</p>
                    <p className="font-body text-body-sm text-on-surface-muted">{req.pos}</p>
                  </td>
                  <td className="px-lg py-md">
                    <span className="font-body text-body-md text-on-surface-body">{req.requester}</span>
                  </td>
                  <td className="px-lg py-md text-right">
                    <span className="font-label text-label-lg text-danger tabular-nums">{formatRupiah(req.amount)}</span>
                  </td>
                  <td className="px-lg py-md">
                    <span className={`inline-flex items-center px-sm py-xs rounded-full font-label text-label-sm ${STATUS_STYLES[req.status]}`}>
                      {STATUS_LABELS[req.status]}
                    </span>
                  </td>
                  <td className="px-lg py-md text-right">
                    {req.status === 'menunggu' ? (
                      <div className="inline-flex items-center justify-end gap-xs">
                        <button
                          type="button"
                          onClick={() => onOpenNota(req)}
                          className="px-sm py-xs rounded-xl bg-surface border border-outline text-on-surface-body hover:bg-surface-subtle font-label text-label-sm"
                        >
                          <span>Nota</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDecide(req, true)}
                          className="px-md py-xs rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-sm"
                        >
                          <span>Setujui</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDecide(req, false)}
                          className="px-md py-xs rounded-xl bg-danger-container text-on-danger-container hover:bg-danger hover:text-on-danger font-label text-label-sm"
                        >
                          <span>Tolak</span>
                        </button>
                      </div>
                    ) : (
                      <span className="font-label text-label-sm text-on-surface-muted">Selesai</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
