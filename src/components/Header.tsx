import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { DeveloperProfile } from '../data/portfolioData';

interface HeaderProps {
  profile: DeveloperProfile;
}

const NAV_ITEMS = [
  { label: 'Karya Web', href: '#karya' },
  { label: 'Arsip Game', href: '#game' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Kontak', href: '#kontak' },
];

export function Header({ profile }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA] border-b border-[#E2E2DF]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zona 1: Monogram / Nama tunggal */}
        <a
          href="#"
          className="font-display font-bold text-lg tracking-[-0.03em] text-[#111111] whitespace-nowrap shrink-0 hover:text-[#002FA7] transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#002FA7]"
        >
          {profile.name}
        </a>

        {/* Zona 2: Tautan navigasi satu baris */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#555555]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#111111] border-b border-transparent hover:border-[#111111] transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#002FA7]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Satu indikator status / aksi utama */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kontak"
            className="hidden sm:inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[#E2E2DF] bg-[#F2F2F0] hover:border-[#002FA7] hover:text-[#002FA7] rounded text-xs font-mono text-[#111111] whitespace-nowrap shrink-0 transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002FA7]"
          >
            <span className="w-1.5 h-1.5 bg-[#002FA7] shrink-0" aria-hidden="true" />
            <span>{profile.availabilityText}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#E2E2DF] rounded text-[#111111] hover:bg-[#F2F2F0] transition-colors duration-200 ease-out"
          >
            {mobileMenuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Menu seluler */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E2E2DF] bg-[#FAFAFA] px-5 py-4">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-medium text-[#111111] border-b border-[#E2E2DF] last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 inline-flex items-center gap-2 text-xs font-mono text-[#002FA7]"
            >
              <span className="w-1.5 h-1.5 bg-[#002FA7]" aria-hidden="true" />
              <span>{profile.availabilityText}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
