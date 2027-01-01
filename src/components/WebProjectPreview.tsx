import { useState } from 'react';
import { Layers } from 'lucide-react';
import type { WebProject } from '../data/portfolioData';

interface WebProjectPreviewProps {
  project: WebProject;
}

export function WebProjectPreview({ project }: WebProjectPreviewProps) {
  const [imgError, setImgError] = useState(false);

  if (project.imageUrl && !imgError) {
    return (
      <img
        src={project.imageUrl}
        alt={`Pratinjau antarmuka ${project.title}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-top transition-transform duration-200 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  if (project.schematicVariant === 'sma-taallumul') {
    return (
      <div className="w-full h-full bg-[#F2F2F0] p-4 sm:p-5 flex flex-col justify-between transition-transform duration-200 ease-out group-hover:scale-[1.03]">
        <div className="flex items-center justify-between border-b border-[#E2E2DF] pb-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 bg-[#002FA7] shrink-0" />
            <span className="font-mono text-[11px] font-medium text-[#111111] truncate">
              SMA ISLAM TA`ALLUMUL HUDA BUMIAYU
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#555555] shrink-0">PORTAL RESMI</span>
        </div>

        <div className="grid grid-cols-12 gap-3 my-3 flex-1">
          <div className="col-span-7 bg-[#FAFAFA] border border-[#E2E2DF] rounded-[2px] p-3 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="font-mono text-[10px] text-[#002FA7]">BERANDA AKADEMIK</span>
              <div className="h-2.5 w-4/5 bg-[#111111]" />
              <div className="h-1.5 w-full bg-[#E2E2DF]" />
              <div className="h-1.5 w-3/4 bg-[#E2E2DF]" />
            </div>
            <div className="pt-2 border-t border-[#E2E2DF] flex items-center justify-between font-mono text-[10px] text-[#555555]">
              <span>PPDB DARING</span>
              <span className="text-[#111111] font-medium">AKTIF</span>
            </div>
          </div>

          <div className="col-span-5 bg-[#FAFAFA] border border-[#E2E2DF] rounded-[2px] p-2.5 flex flex-col justify-between">
            <span className="font-mono text-[10px] text-[#555555]">MODUL UTAMA</span>
            <div className="space-y-1.5 my-2">
              {['Profil Sekolah', 'Berita & Agenda', 'Galeri Siswa', 'Info PPDB'].map((item) => (
                <div
                  key={item}
                  className="px-2 py-1 bg-[#F2F2F0] border border-[#E2E2DF] font-mono text-[9px] text-[#111111] truncate"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-[#555555]">
          <span>AKSES PUBLIK · RESPONSIF</span>
          <span>BUMIAYU, JATENG</span>
        </div>
      </div>
    );
  }

  if (project.schematicVariant === 'foodrescue') {
    return (
      <div className="w-full h-full bg-[#111111] text-[#FAFAFA] p-4 sm:p-5 flex flex-col justify-between transition-transform duration-200 ease-out group-hover:scale-[1.03]">
        <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-2.5">
          <span className="font-mono text-[11px] text-[#FAFAFA]">
            FOODRESCUE — ALUR PENYELAMATAN PANGAN
          </span>
          <span className="font-mono text-[11px] text-[#8DA9FF] tabular-nums">
            DISTRIBUSI AKTIF
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-3 flex-1 items-stretch">
          {[
            { step: '01', title: 'MITRA KULINER', desc: 'Input stok surplus' },
            { step: '02', title: 'VERIFIKASI', desc: 'Cek layak konsumsi' },
            { step: '03', title: 'PENYALURAN', desc: 'Ambil & antarkan' },
          ].map((stage) => (
            <div
              key={stage.step}
              className="bg-[#1B1B1B] border border-[#2A2A2A] rounded-[2px] p-2.5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-[#8DA9FF]">{stage.step}</span>
                <span className="w-1.5 h-1.5 bg-[#002FA7]" />
              </div>
              <div>
                <p className="font-mono text-[10px] font-medium text-[#FAFAFA] mb-1">
                  {stage.title}
                </p>
                <p className="font-sans text-[10px] text-[#999999] leading-tight">{stage.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-[#999999]">
          <span>KURANGI LIMBAH MAKANAN</span>
          <span className="tabular-nums">SISTEM DONASI</span>
        </div>
      </div>
    );
  }

  if (project.schematicVariant === 'animevault') {
    return (
      <div className="w-full h-full bg-[#111111] text-[#FAFAFA] p-4 sm:p-5 flex flex-col justify-between transition-transform duration-200 ease-out group-hover:scale-[1.03]">
        <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 bg-[#002FA7] shrink-0" />
            <span className="font-mono text-[11px] font-medium text-[#FAFAFA] truncate">
              ANIMEVAULT — DATABASE &amp; KOLEKSI
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#8DA9FF] shrink-0">MULTI-SOURCE</span>
        </div>

        <div className="grid grid-cols-12 gap-2.5 my-3 flex-1">
          <div className="col-span-7 bg-[#1B1B1B] border border-[#2A2A2A] rounded-[2px] p-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <span className="font-mono text-[9px] text-[#8DA9FF]">MAL · ANILIST · KITSU</span>
              <p className="font-display text-xs font-semibold text-[#FAFAFA]">
                Eksplor &amp; Tambah Koleksi
              </p>
              <div className="mt-2 px-2 py-1.5 bg-[#111111] border border-[#2A2A2A] font-mono text-[9px] text-[#999999] flex items-center justify-between">
                <span>Cari judul anime...</span>
                <span className="text-[#8DA9FF]">CARI</span>
              </div>
            </div>
            <div className="pt-2 border-t border-[#2A2A2A] flex items-center justify-between font-mono text-[9px] text-[#999999]">
              <span>FILTER GENRE</span>
              <span className="text-[#FAFAFA]">JADWAL MUSIMAN</span>
            </div>
          </div>

          <div className="col-span-5 bg-[#1B1B1B] border border-[#2A2A2A] rounded-[2px] p-2.5 flex flex-col justify-between">
            <span className="font-mono text-[9px] text-[#999999]">FITUR UTAMA</span>
            <div className="space-y-1.5 my-1">
              {['Koleksi Pribadi', 'Tier List', 'Kuis & Sinopsis', 'Statistik'].map((item) => (
                <div
                  key={item}
                  className="px-2 py-1 bg-[#111111] border border-[#2A2A2A] font-mono text-[9px] text-[#FAFAFA] truncate"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-[#999999]">
          <span>TOP RATING · AIRING · UPCOMING</span>
          <span className="tabular-nums">FULL-STACK</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#F2F2F0] flex flex-col items-center justify-center p-6 text-center">
      <Layers size={28} strokeWidth={1.5} className="text-[#111111] mb-2" />
      <p className="font-display font-medium text-sm text-[#111111]">{project.title}</p>
    </div>
  );
}
