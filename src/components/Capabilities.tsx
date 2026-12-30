import { ArrowUpRight } from 'lucide-react';
import { CAPABILITIES } from '../data/content';
import { Reveal } from './Motion';

export function Capabilities() {
  return (
    <section id="capabilities" className="py-20 lg:py-28 border-b border-[#DCDFE6] dark:border-[#222630]">
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2D7A00] dark:text-[#A3FF12] mb-2">
              Core Engineering Practice
            </p>
            <h2 className="font-display font-bold tracking-tight text-[#111318] dark:text-[#F5F7FA] text-3xl lg:text-[2.5rem] leading-[1.12]">
              Built for teams that cannot afford manual drift or flaky releases.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#525866] dark:text-[#9CA3AF] max-w-sm leading-relaxed">
            Every engagement delivers version-controlled source code, clear operator guides, and measurable time savings within the first milestone.
          </p>
        </Reveal>

        {/* Asymmetric bento grid: col-span-7 / col-span-5 on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {CAPABILITIES.map((cap, idx) => {
            const colSpan =
              idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
            return (
              <Reveal key={cap.index} delay={idx * 75} className={colSpan}>
                <article
                  className="h-full nt-card-lift rounded-xl border border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF] dark:bg-[#15171C] p-6 sm:p-8 flex flex-col justify-between hover:border-[#B6BCC8] dark:hover:border-[#39404E]"
                >
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-4">
                    <span className="font-mono text-sm font-medium tabular-nums text-[#2D7A00] dark:text-[#A3FF12]">
                      {cap.index}
                    </span>
                    <span className="text-xs text-[#525866] dark:text-[#9CA3AF] text-right">
                      {cap.sectors}
                    </span>
                  </div>

                  <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-tight text-[#111318] dark:text-[#F5F7FA]">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#454B57] dark:text-[#C5CBD6]">
                    {cap.tagline}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                    {cap.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 pt-5 border-t border-[#ECEEF2] dark:border-[#222630]">
                    {cap.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="text-sm text-[#323741] dark:text-[#D1D5DB] leading-snug flex gap-3"
                      >
                        <span
                          aria-hidden="true"
                          className="font-mono text-[#2D7A00] dark:text-[#A3FF12] shrink-0"
                        >
                          —
                        </span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-[#ECEEF2] dark:border-[#222630] flex items-center justify-end">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111318] dark:text-[#F3F4F6] hover:text-[#2D7A00] dark:hover:text-[#A3FF12] transition-colors whitespace-nowrap shrink-0"
                  >
                    Discuss this workflow
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
