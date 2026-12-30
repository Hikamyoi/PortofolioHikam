import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { WebProject, WebProjectCategory } from '../data/portfolioData';
import { WebProjectPreview } from './WebProjectPreview';

interface WebProjectsSectionProps {
  projects: WebProject[];
}

const CATEGORIES: WebProjectCategory[] = ['Semua', 'Full-Stack', 'Frontend', 'Sistem'];

export function WebProjectsSection({ projects }: WebProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<WebProjectCategory>('Semua');

  const filteredProjects =
    activeCategory === 'Semua'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="karya" className="border-b border-[#E2E2DF] bg-[#FAFAFA] scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        {/* Header Bagian & Filter Tab */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#111111]">
          <div>
            <p className="font-mono text-xs tracking-[0.08em] text-[#555555] mb-3">
              Indeks Karya Terpilih
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#111111] [text-wrap:balance]">
              Proyek Web Pilihan
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori proyek web"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2F2F0] border border-[#E2E2DF] rounded self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0 transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002FA7] ${
                    isActive
                      ? 'bg-[#111111] text-[#FAFAFA]'
                      : 'text-[#555555] hover:text-[#111111]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Daftar Indeks Editorial */}
        <div className="divide-y divide-[#E2E2DF] border-b border-[#E2E2DF]">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              {/* Nomor Indeks */}
              <div className="lg:col-span-1 flex items-center justify-between lg:block">
                <span className="font-mono text-sm font-medium tabular-nums text-[#002FA7]">
                  {project.indexNumber}
                </span>
                <span className="lg:hidden font-mono text-xs tabular-nums text-[#555555]">
                  {project.year} · {project.category}
                </span>
              </div>

              {/* Informasi Proyek */}
              <div className="lg:col-span-6 flex flex-col justify-between h-full">
                <div>
                  <div className="hidden lg:flex items-center gap-2.5 font-mono text-xs text-[#555555] mb-3 tabular-nums">
                    <span>{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-[#111111] mb-3 group-hover:text-[#002FA7] transition-colors duration-200 ease-out">
                    {project.title}
                  </h3>

                  <p className="text-[15px] leading-[1.6] text-[#555555] line-clamp-2 max-w-[60ch] mb-5">
                    {project.summary}
                  </p>

                  {/* Tech Stack Monospace (Kotak tajam 2px, bukan pill) */}
                  <div className="flex flex-wrap items-center gap-2 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] text-[#111111] bg-[#F2F2F0] border border-[#E2E2DF] rounded-[2px] px-2.5 py-1 whitespace-nowrap"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tautan Aksi */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-6">
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#002FA7] border-b border-[#111111] hover:border-[#002FA7] pb-0.5 whitespace-nowrap shrink-0 transition-colors duration-200 ease-out"
                    >
                      <span>Demo Langsung</span>
                      <ArrowUpRight size={15} strokeWidth={1.5} />
                    </a>

                    <a
                      href={project.sourceCodeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#555555] hover:text-[#111111] border-b border-transparent hover:border-[#111111] pb-0.5 whitespace-nowrap shrink-0 transition-colors duration-200 ease-out"
                    >
                      <span>Kode Sumber</span>
                      <ArrowUpRight size={15} strokeWidth={1.5} />
                    </a>
                  </div>

                  <span className="font-mono text-xs text-[#555555] tabular-nums">
                    {project.metricsLabel}
                  </span>
                </div>
              </div>

              {/* Area Pratinjau Gambar */}
              <div className="lg:col-span-5">
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Buka pratinjau ${project.title}`}
                  className="block aspect-[16/10] w-full border border-[#E2E2DF] rounded overflow-hidden bg-[#F2F2F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002FA7]"
                >
                  <WebProjectPreview project={project} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
