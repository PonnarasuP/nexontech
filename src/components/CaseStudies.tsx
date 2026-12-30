import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy, type FilterSector } from '../data/content';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Motion';

const SECTOR_FILTERS: FilterSector[] = ['All', 'Manufacturing', 'Supermarkets', 'Enterprise'];

interface CaseStudiesProps {
  selectedCase: CaseStudy | null;
  onSelectCase: (cs: CaseStudy | null) => void;
  onRequestSimilar: (sector: string, title: string) => void;
}

export function CaseStudies({
  selectedCase,
  onSelectCase,
  onRequestSimilar,
}: CaseStudiesProps) {
  const [filter, setFilter] = useState<FilterSector>('All');

  const visibleStudies =
    filter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.sector === filter);

  return (
    <section
      id="case-studies"
      className="py-20 lg:py-28 border-b border-[#DCDFE6] dark:border-[#222630]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#2D7A00] dark:text-[#A3FF12] mb-2">
              Selected Case Studies
            </p>
            <h2 className="font-display font-bold tracking-tight text-[#111318] dark:text-[#F5F7FA] text-3xl lg:text-[2.5rem] leading-[1.12]">
              Measured outcomes from production lines and retail floors.
            </h2>
          </div>

          {/* Interactive sector filter segmented control */}
          <div
            role="tablist"
            aria-label="Filter case studies by industry"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-[#DCDFE6] dark:border-[#2A2F3A] bg-[#ECEEF2] dark:bg-[#15171C] self-start lg:self-auto"
          >
            {SECTOR_FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FFFFFF] dark:bg-[#262A34] text-[#111318] dark:text-[#F5F7FA] shadow-sm'
                      : 'text-[#525866] dark:text-[#9CA3AF] hover:text-[#111318] dark:hover:text-[#F3F4F6]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          className={`grid grid-cols-1 gap-6 ${
            visibleStudies.length === 1
              ? 'lg:grid-cols-1 max-w-3xl'
              : visibleStudies.length === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleStudies.map((cs, idx) => (
            <article
              key={`${filter}-${cs.id}`}
              style={{ animationDelay: `${idx * 75}ms` }}
              onClick={() => onSelectCase(cs)}
              className="nt-card-enter nt-card-lift group cursor-pointer rounded-xl border border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF] dark:bg-[#15171C] overflow-hidden flex flex-col justify-between hover:border-[#2D7A00]/60 dark:hover:border-[#A3FF12]/60"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#1D2027]">
                  <ResilientImage
                    src={cs.image}
                    alt={cs.imageAlt}
                    fallbackLabel={cs.client}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6">
                  {/* Unboxed inline metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#525866] dark:text-[#9CA3AF] mb-3">
                    <span className="font-medium text-[#2D7A00] dark:text-[#A3FF12]">
                      {cs.sector}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{cs.client}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{cs.year}</span>
                  </div>

                  <h3 className="font-display font-semibold text-xl leading-snug tracking-tight text-[#111318] dark:text-[#F5F7FA] group-hover:text-[#2D7A00] dark:group-hover:text-[#A3FF12] transition-colors">
                    {cs.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                    {cs.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-[#ECEEF2] dark:border-[#222630] flex items-end justify-between gap-4">
                <div>
                  <div className="font-display font-bold text-2xl tabular-nums tracking-tight text-[#111318] dark:text-[#F5F7FA]">
                    {cs.headlineMetric}
                  </div>
                  <div className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                    {cs.headlineLabel}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectCase(cs);
                  }}
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#111318] dark:text-[#F3F4F6] group-hover:text-[#2D7A00] dark:group-hover:text-[#A3FF12] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Read Brief
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="nt-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
          onClick={() => onSelectCase(null)}
        >
          <div
            className="nt-modal-panel relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-[#DCDFE6] dark:border-[#2A2F3A] bg-[#FFFFFF] dark:bg-[#13151A] text-[#111318] dark:text-[#F3F4F6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF]/95 dark:bg-[#13151A]/95 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs text-[#525866] dark:text-[#9CA3AF] truncate">
                <span className="font-medium text-[#2D7A00] dark:text-[#A3FF12]">
                  {selectedCase.sector}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{selectedCase.client}</span>
                <span aria-hidden="true">·</span>
                <span className="shrink-0">{selectedCase.region}</span>
              </div>
              <button
                type="button"
                aria-label="Close case study"
                onClick={() => onSelectCase(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div>
                <h3
                  id="case-study-modal-title"
                  className="font-display font-bold text-2xl sm:text-3xl tracking-tight leading-tight"
                >
                  {selectedCase.title}
                </h3>
                <p className="mt-2 text-sm text-[#525866] dark:text-[#9CA3AF]">
                  Timeline: {selectedCase.duration}
                </p>
              </div>

              <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#DCDFE6] dark:border-[#262A33]">
                <ResilientImage
                  src={selectedCase.image}
                  alt={selectedCase.imageAlt}
                  fallbackLabel={selectedCase.client}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 border-y border-[#DCDFE6] dark:border-[#262A33]">
                {selectedCase.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-display font-bold text-2xl tabular-nums text-[#111318] dark:text-[#A3FF12]">
                      {m.value}
                    </div>
                    <div className="text-xs sm:text-sm text-[#525866] dark:text-[#9CA3AF] mt-1">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-display font-semibold text-lg mb-2">The Challenge</h4>
                <p className="text-[15px] leading-relaxed text-[#454B57] dark:text-[#C5CBD6]">
                  {selectedCase.challenge}
                </p>
              </div>

              <div>
                <h4 className="font-display font-semibold text-lg mb-3">
                  Architecture &amp; Execution
                </h4>
                <ul className="space-y-3">
                  {selectedCase.solution.map((step) => (
                    <li
                      key={step}
                      className="flex gap-3 text-[15px] leading-relaxed text-[#454B57] dark:text-[#C5CBD6]"
                    >
                      <span
                        aria-hidden="true"
                        className="font-mono text-[#2D7A00] dark:text-[#A3FF12] shrink-0"
                      >
                        —
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#DCDFE6] dark:border-[#262A33]">
                <p className="text-xs font-medium text-[#525866] dark:text-[#9CA3AF] mb-1">
                  Primary Stack
                </p>
                <p className="font-mono text-xs sm:text-sm text-[#111318] dark:text-[#E5E7EB]">
                  {selectedCase.stack}
                </p>
              </div>

              <blockquote className="rounded-lg border border-[#DCDFE6] dark:border-[#262A33] bg-[#F4F5F7] dark:bg-[#191C23] p-5">
                <p className="text-[15px] leading-relaxed text-[#111318] dark:text-[#F3F4F6]">
                  &ldquo;{selectedCase.quote.text}&rdquo;
                </p>
                <footer className="mt-3 text-xs text-[#525866] dark:text-[#9CA3AF]">
                  <span className="font-semibold text-[#111318] dark:text-[#E5E7EB]">
                    {selectedCase.quote.author}
                  </span>{' '}
                  · {selectedCase.quote.role}
                </footer>
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectCase(null)}
                  className="px-4 py-2.5 text-sm font-medium rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors cursor-pointer"
                >
                  Back to Overview
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onRequestSimilar(selectedCase.sector, selectedCase.title);
                    onSelectCase(null);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] transition-colors cursor-pointer"
                >
                  Discuss a Similar Build
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
