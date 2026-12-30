import type { CapabilityColumn, ExperienceItem } from '../data/portfolioData';

interface AboutSectionProps {
  capabilities: CapabilityColumn[];
  experiences: ExperienceItem[];
}

export function AboutSection({ capabilities, experiences }: AboutSectionProps) {
  return (
    <section id="tentang" className="border-b border-[#E2E2DF] bg-[#FAFAFA] scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Kolom Kiri */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-[0.08em] text-[#555555] mb-3">
              Prinsip Rekayasa
            </p>
            <h2 className="font-display font-bold text-3xl tracking-[-0.03em] text-[#111111] mb-4 [text-wrap:balance]">
              Struktur yang jernih di balik setiap interaksi.
            </h2>
            <p className="text-[15px] leading-[1.65] text-[#555555]">
              Baik saat menyusun skema basis data aplikasi web maupun mengatur hierarki kelas aktor di Greenfoot dan Alice 3, saya berpegang pada kode yang mudah dirawat, tipe data yang ketat, dan pengalaman pengguna tanpa distraksi.
            </p>
          </div>

          {/* Kolom Kanan */}
          <div className="lg:col-span-8 space-y-12">
            {/* Kapabilitas Inti */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-10 border-b border-[#E2E2DF]">
              {capabilities.map((cap) => (
                <div key={cap.index} className="space-y-3">
                  <span className="font-mono text-xs text-[#002FA7] block tabular-nums">
                    {cap.index}
                  </span>
                  <h3 className="font-display font-bold text-lg text-[#111111]">
                    {cap.title}
                  </h3>
                  <p className="text-sm leading-[1.6] text-[#555555]">{cap.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {cap.tools.map((tool) => (
                      <span
                        key={tool}
                        className="font-mono text-[11px] text-[#111111] bg-[#F2F2F0] border border-[#E2E2DF] rounded-[2px] px-2 py-0.5"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Pengalaman Singkat */}
            <div>
              <p className="font-mono text-xs tracking-[0.08em] text-[#555555] mb-6">
                Rekam Jejak &amp; Pengajaran
              </p>
              <div className="divide-y divide-[#E2E2DF] border-t border-b border-[#E2E2DF]">
                {experiences.map((exp) => (
                  <div
                    key={exp.period}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                  >
                    <div className="sm:col-span-4 font-mono text-xs text-[#555555] tabular-nums pt-0.5">
                      {exp.period}
                    </div>
                    <div className="sm:col-span-8">
                      <h4 className="font-display font-semibold text-base text-[#111111]">
                        {exp.role}
                      </h4>
                      <p className="font-mono text-xs text-[#002FA7] mt-0.5 mb-2">
                        {exp.organization}
                      </p>
                      <p className="text-sm leading-[1.6] text-[#555555]">{exp.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
