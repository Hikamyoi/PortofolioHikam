import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import type { DeveloperProfile } from '../data/portfolioData';

interface FooterProps {
  profile: DeveloperProfile;
}

export function Footer({ profile }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const tempInput = document.createElement('input');
      tempInput.value = profile.email;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <footer id="kontak" className="bg-[#111111] text-[#FAFAFA] scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-16 pb-12 lg:pt-20 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#2A2A2A] items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.08em] text-[#9A9A96] mb-4">
              Kontak &amp; Kolaborasi
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-[#FAFAFA] [text-wrap:balance] mb-5">
              Mari membangun sistem web atau simulasi interaktif bersama.
            </h2>
            <p className="text-sm sm:text-base text-[#B8B8B4] max-w-[56ch] leading-[1.65]">
              Tersedia untuk proyek pengembangan aplikasi web penuh, konsultasi antarmuka frontend, maupun kolaborasi materi simulasi edukatif.
            </p>
          </div>

          {/* Tautan Email Langsung & Tombol Salin */}
          <div className="lg:col-span-5 flex flex-col lg:items-end gap-3">
            <span className="font-mono text-xs text-[#9A9A96]">Surel Langsung</span>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#FAFAFA] hover:bg-[#002FA7] text-[#111111] hover:text-[#FAFAFA] rounded text-sm font-mono transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAFAFA]"
              >
                <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>{profile.email}</span>
                <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Salin alamat email"
                className="inline-flex items-center gap-2 px-4 py-3 border border-[#2A2A2A] hover:border-[#FAFAFA] text-[#FAFAFA] rounded text-sm font-mono transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAFAFA]"
              >
                {copied ? (
                  <>
                    <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>Disalin</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>
            <div aria-live="polite" className="h-5 font-mono text-xs text-[#8DA9FF]">
              {copied ? 'Email disalin!' : ''}
            </div>
          </div>
        </div>

        {/* Baris Bawah: Tautan Sosial & Hak Cipta */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="font-mono text-xs text-[#9A9A96]">
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-[#FAFAFA] hover:text-[#8DA9FF] transition-colors duration-200 ease-out"
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-[#FAFAFA] hover:text-[#8DA9FF] transition-colors duration-200 ease-out"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
            <a
              href={profile.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-[#FAFAFA] hover:text-[#8DA9FF] transition-colors duration-200 ease-out"
            >
              <span>Instagram</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
            <a
              href={profile.socials.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-[#FAFAFA] hover:text-[#8DA9FF] transition-colors duration-200 ease-out"
            >
              <span>WhatsApp</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
