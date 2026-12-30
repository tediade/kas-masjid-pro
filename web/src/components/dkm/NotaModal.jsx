import { X } from 'lucide-react';

export default function NotaModal({ nota, onClose }) {
  if (!nota) return null;

  return (
    <div
      className="fixed inset-0 z-40 bg-on-background/50 flex items-center justify-center p-lg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nota-title"
      onClick={onClose}
    >
      <div
        className="bg-surface rounded-2xl border border-outline shadow-lg w-full max-w-md p-xl flex flex-col gap-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-sm">
          <div>
            <span className="font-mono text-mono-sm text-primary">{nota.code}</span>
            <h3 id="nota-title" className="font-title text-title-md text-on-surface mt-xs">Pratinjau Lampiran Nota</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau nota"
            className="w-8 h-8 rounded-xl bg-surface-subtle text-on-surface-body flex items-center justify-center"
          >
            <X className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>
        <div className="bg-background rounded-xl border border-outline p-lg flex flex-col gap-xs">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface">{nota.desc}</span>
            <span className="font-label text-label-lg text-danger tabular-nums">{nota.amt}</span>
          </div>
          <p className="font-mono text-mono-sm text-on-surface-muted">{nota.ref}</p>
        </div>
        <button type="button" onClick={onClose} className="w-full py-md rounded-xl bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg">
          <span>Tutup</span>
        </button>
      </div>
    </div>
  );
}
