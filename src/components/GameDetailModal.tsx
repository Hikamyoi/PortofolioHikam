import { useEffect, useState } from 'react';
import { Code2, Download, Gamepad2, X } from 'lucide-react';
import type { GameProject } from '../data/portfolioData';

interface GameDetailModalProps {
  game: GameProject | null;
  onClose: () => void;
}

export function GameDetailModal({ game, onClose }: GameDetailModalProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgError = game ? failedSrc === game.screenshotUrl : false;

  useEffect(() => {
    if (!game) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [game, onClose]);

  if (!game) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/70"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-game-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAFAFA] border border-[#111111] rounded shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="sticky top-0 z-10 bg-[#FAFAFA] border-b border-[#E2E2DF] px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`font-mono text-[11px] font-medium px-2.5 py-1 rounded-[2px] border whitespace-nowrap shrink-0 ${
                game.engine === 'Greenfoot'
                  ? 'bg-[#002FA7] text-[#FAFAFA] border-[#002FA7]'
                  : 'bg-[#111111] text-[#FAFAFA] border-[#111111]'
              }`}
            >
              {game.engine.toUpperCase()}
            </span>
            <span className="font-mono text-xs text-[#555555] truncate tabular-nums">
              {game.codeNumber} · {game.year} · {game.genre}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela detail game"
            className="w-9 h-9 inline-flex items-center justify-center border border-[#E2E2DF] rounded text-[#111111] hover:bg-[#111111] hover:text-[#FAFAFA] hover:border-[#111111] transition-colors duration-200 ease-out shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002FA7]"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* Konten Modal */}
        <div className="p-5 sm:p-8 space-y-8">
          {/* Judul & Pratinjau Besar */}
          <div>
            <h3
              id="modal-game-title"
              className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-[#111111] mb-4"
            >
              {game.title}
            </h3>

            <div className="aspect-video w-full border border-[#E2E2DF] rounded overflow-hidden bg-[#111111]">
              {!imgError ? (
                <img
                  src={game.screenshotUrl}
                  alt={`Tangkapan layar gameplay ${game.title}`}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedSrc(game.screenshotUrl)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-[#FAFAFA] p-6">
                  <Gamepad2 size={36} strokeWidth={1.5} className="mb-3" />
                  <p className="font-display font-medium text-base">{game.title}</p>
                </div>
              )}
            </div>
          </div>

          {/* Penjelasan Teknis & Kontrol */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2 border-t border-[#E2E2DF]">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h4 className="font-mono text-xs tracking-[0.06em] text-[#555555] mb-2.5">
                  Implementasi Teknis &amp; Arsitektur OOP
                </h4>
                <p className="text-[15px] leading-[1.65] text-[#111111] mb-4">
                  {game.technicalOverview}
                </p>
                <ul className="space-y-2">
                  {game.architectureNotes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 text-sm leading-[1.6] text-[#555555]"
                    >
                      <span className="mt-2 w-1.5 h-1.5 bg-[#002FA7] shrink-0" aria-hidden="true" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cuplikan Kode */}
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-[#555555] mb-2">
                  <Code2 size={14} strokeWidth={1.5} />
                  <span>{game.codeSnippetTitle}</span>
                </div>
                <pre className="p-4 bg-[#111111] text-[#FAFAFA] border border-[#111111] rounded font-mono text-xs leading-[1.6] overflow-x-auto">
                  <code>{game.codeSnippet}</code>
                </pre>
              </div>
            </div>

            {/* Kolom Kanan: Mekanik Inti & Kontrol Permainan */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-5 bg-[#F2F2F0] border border-[#E2E2DF] rounded">
                <h4 className="font-mono text-xs tracking-[0.06em] text-[#555555] mb-3">
                  Mekanik Inti
                </h4>
                <ul className="space-y-2.5">
                  {game.coreMechanics.map((mechanic) => (
                    <li
                      key={mechanic}
                      className="text-sm text-[#111111] pb-2 border-b border-[#E2E2DF] last:border-b-0 last:pb-0"
                    >
                      {mechanic}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 bg-[#FAFAFA] border border-[#E2E2DF] rounded">
                <h4 className="font-mono text-xs tracking-[0.06em] text-[#555555] mb-3">
                  Kontrol Permainan
                </h4>
                <div className="space-y-2.5">
                  {game.controls.map((ctrl) => (
                    <div
                      key={ctrl.key}
                      className="flex items-start justify-between gap-3 text-sm pb-2 border-b border-[#E2E2DF] last:border-b-0 last:pb-0"
                    >
                      <kbd className="font-mono text-[11px] bg-[#F2F2F0] border border-[#E2E2DF] rounded-[2px] px-2 py-0.5 text-[#111111] whitespace-nowrap shrink-0">
                        {ctrl.key}
                      </kbd>
                      <span className="text-[#555555] text-right">{ctrl.action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bilah Aksi Bawah */}
          <div className="pt-6 border-t border-[#E2E2DF] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={game.downloadUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#111111] hover:bg-[#002FA7] text-[#FAFAFA] px-5 py-2.5 rounded text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ease-out"
              >
                <Download size={16} strokeWidth={1.5} />
                <span>{game.downloadLabel}</span>
              </a>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="text-sm font-medium text-[#555555] hover:text-[#111111] transition-colors duration-200 ease-out"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
