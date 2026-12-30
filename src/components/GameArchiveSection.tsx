import { useState } from 'react';
import { ArrowUpRight, Gamepad2 } from 'lucide-react';
import type { GameEngineType, GameProject } from '../data/portfolioData';
import { GameDetailModal } from './GameDetailModal';

interface GameArchiveSectionProps {
  games: GameProject[];
}

const ENGINE_FILTERS: GameEngineType[] = ['Semua Game', 'Greenfoot (Java)', 'Alice 3 (3D)'];

export function GameArchiveSection({ games }: GameArchiveSectionProps) {
  const [selectedEngine, setSelectedEngine] = useState<GameEngineType>('Semua Game');
  const [activeGame, setActiveGame] = useState<GameProject | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredGames =
    selectedEngine === 'Semua Game'
      ? games
      : games.filter((game) => game.engineLabel === selectedEngine);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="game" className="border-b border-[#E2E2DF] bg-[#F2F2F0] scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        {/* Header Bagian & Filter Engine */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#111111]">
          <div>
            <p className="font-mono text-xs tracking-[0.08em] text-[#002FA7] mb-3">
              Arsip Simulasi &amp; Pemrograman Berorientasi Objek
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#111111] [text-wrap:balance]">
              Arsip Pengembangan Game: Alice 3 &amp; Greenfoot
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter engine game"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FAFAFA] border border-[#E2E2DF] rounded self-start md:self-auto"
          >
            {ENGINE_FILTERS.map((engine) => {
              const isActive = selectedEngine === engine;
              return (
                <button
                  key={engine}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedEngine(engine)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0 transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002FA7] ${
                    isActive
                      ? 'bg-[#111111] text-[#FAFAFA]'
                      : 'text-[#555555] hover:text-[#111111]'
                  }`}
                >
                  {engine}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid Kaset / Lembar Spesifikasi Teknis */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredGames.map((game) => {
            const isGreenfoot = game.engine === 'Greenfoot';
            const hasImageError = failedImages[game.id];

            return (
              <article
                key={game.id}
                className="group bg-[#FAFAFA] border border-[#E2E2DF] hover:border-[#111111] rounded flex flex-col justify-between transition-colors duration-200 ease-out"
              >
                <div>
                  {/* Strip Header Spesifikasi Kaset */}
                  <div className="px-5 py-3 border-b border-[#E2E2DF] bg-[#FAFAFA] flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5 font-mono text-xs text-[#555555] tabular-nums min-w-0">
                      <span className="font-medium text-[#111111]">{game.codeNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{game.genre}</span>
                    </div>

                    <span
                      className={`font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-[2px] border whitespace-nowrap shrink-0 ${
                        isGreenfoot
                          ? 'bg-[#002FA7] text-[#FAFAFA] border-[#002FA7]'
                          : 'bg-[#111111] text-[#FAFAFA] border-[#111111]'
                      }`}
                    >
                      {game.engine.toUpperCase()}
                    </span>
                  </div>

                  {/* Screenshot 16:9 dengan pemicu modal */}
                  <button
                    type="button"
                    onClick={() => setActiveGame(game)}
                    aria-label={`Lihat detail dan mekanik ${game.title}`}
                    className="block w-full text-left border-b border-[#E2E2DF] overflow-hidden bg-[#111111] relative focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002FA7]"
                  >
                    <div className="aspect-video w-full overflow-hidden">
                      {!hasImageError ? (
                        <img
                          src={game.screenshotUrl}
                          alt={`Tangkapan layar ${game.title}`}
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(game.id)}
                          className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-[#FAFAFA]">
                          <Gamepad2 size={32} strokeWidth={1.5} className="mb-2" />
                          <span className="font-display text-sm font-medium">{game.title}</span>
                        </div>
                      )}
                    </div>
                  </button>

                  {/* Isi Kartu Spesifikasi */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <h3 className="font-display font-bold text-xl tracking-[-0.02em] text-[#111111] group-hover:text-[#002FA7] transition-colors duration-200 ease-out">
                        {game.title}
                      </h3>
                      <span className="font-mono text-xs text-[#555555] tabular-nums shrink-0">
                        {game.year}
                      </span>
                    </div>

                    <p className="text-sm leading-[1.6] text-[#555555] mb-5">
                      {game.shortDescription}
                    </p>

                    {/* Spesifikasi Mekanik & Kontrol */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E2E2DF]">
                      <div>
                        <p className="font-mono text-[11px] text-[#555555] mb-2">Mekanik Inti</p>
                        <ul className="space-y-1.5">
                          {game.coreMechanics.slice(0, 3).map((item) => (
                            <li
                              key={item}
                              className="text-xs text-[#111111] leading-[1.45] flex items-start gap-2"
                            >
                              <span
                                className="mt-1.5 w-1 h-1 bg-[#002FA7] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="font-mono text-[11px] text-[#555555] mb-2">Kontrol Utama</p>
                        <div className="space-y-1.5">
                          {game.controls.slice(0, 3).map((ctrl) => (
                            <div
                              key={ctrl.key}
                              className="flex items-center justify-between gap-2 text-xs"
                            >
                              <kbd className="font-mono text-[10px] bg-[#F2F2F0] border border-[#E2E2DF] rounded-[2px] px-1.5 py-0.5 text-[#111111] whitespace-nowrap shrink-0">
                                {ctrl.key}
                              </kbd>
                              <span className="text-[#555555] truncate text-right">
                                {ctrl.action}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Kartu */}
                <div className="px-5 sm:px-6 py-4 border-t border-[#E2E2DF] flex items-center justify-between gap-4 bg-[#FAFAFA]">
                  <button
                    type="button"
                    onClick={() => setActiveGame(game)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#002FA7] transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002FA7]"
                  >
                    <span>Detail &amp; Mekanik Game</span>
                    <ArrowUpRight size={15} strokeWidth={1.5} />
                  </button>

                  <a
                    href={game.downloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs text-[#555555] hover:text-[#111111] transition-colors duration-200 ease-out"
                  >
                    {game.downloadLabel}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Modal Detail & Mekanik */}
      <GameDetailModal game={activeGame} onClose={() => setActiveGame(null)} />
    </section>
  );
}
