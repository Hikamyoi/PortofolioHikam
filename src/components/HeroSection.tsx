import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, User } from 'lucide-react';
import type { DeveloperProfile } from '../data/portfolioData';

interface HeroSectionProps {
  profile: DeveloperProfile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="border-b border-[#E2E2DF] bg-[#FAFAFA]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-12 pb-12 lg:pt-20 lg:pb-16">
        {/* Grid Editorial Asimetris 12 Kolom */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Kolom Kiri (7 kolom) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs tracking-[0.08em] text-[#002FA7] mb-5">
                {profile.roleTag}
              </p>

              <h1 className="font-display font-bold text-[clamp(2.25rem,4.3vw,3.75rem)] leading-[1.08] tracking-[-0.03em] text-[#111111] [text-wrap:balance] max-w-2xl mb-6">
                {profile.headline}
              </h1>

              <p className="text-base sm:text-lg leading-[1.65] text-[#555555] max-w-[62ch] mb-9">
                {profile.bio}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href="#karya"
                className="inline-flex items-center gap-2.5 bg-[#111111] hover:bg-[#002FA7] text-[#FAFAFA] px-6 py-3 rounded text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002FA7]"
              >
                <span>Lihat Karya Web</span>
                <ArrowDownRight size={16} strokeWidth={1.5} />
              </a>

              <div className="flex items-center gap-6">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#002FA7] border-b border-[#111111] hover:border-[#002FA7] pb-0.5 whitespace-nowrap shrink-0 transition-colors duration-200 ease-out"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={15} strokeWidth={1.5} />
                </a>

                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#002FA7] border-b border-[#111111] hover:border-[#002FA7] pb-0.5 whitespace-nowrap shrink-0 transition-colors duration-200 ease-out"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={15} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>

          {/* Kolom Kanan (5 kolom): Bingkai Potret Editorial */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="w-full max-w-md lg:max-w-none mx-auto">
              <div className="aspect-[4/5] w-full border border-[#E2E2DF] rounded bg-[#F2F2F0] overflow-hidden relative">
                {!imageError ? (
                  <img
                    src={profile.portraitUrl}
                    alt={`Potret studio ${profile.name}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F2F2F0] text-[#555555]">
                    <User size={40} strokeWidth={1.25} className="mb-3 text-[#111111]" />
                    <p className="font-display font-semibold text-sm text-[#111111]">
                      {profile.name}
                    </p>
                    <p className="font-mono text-xs mt-1">{profile.roleTag}</p>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono text-xs text-[#555555]">
                <span>{profile.portraitCaption}</span>
                <span>{profile.location}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Bilah Ringkasan Disiplin Teknis (Full-width di bawah split hero) */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-[#E2E2DF] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-mono text-xs text-[#555555] mb-1">Fokus Web</p>
            <p className="font-display font-semibold text-sm text-[#111111]">
              React, TypeScript &amp; PostgreSQL
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#555555] mb-1">Arsip Simulasi</p>
            <p className="font-display font-semibold text-sm text-[#111111]">
              Greenfoot (Java) &amp; Alice 3
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#555555] mb-1">Pendekatan</p>
            <p className="font-display font-semibold text-sm text-[#111111]">
              Arsitektur Bersih &amp; OOP
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#555555] mb-1">Basis Studio</p>
            <p className="font-display font-semibold text-sm text-[#111111]">
              {profile.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
