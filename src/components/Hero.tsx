import { ArrowRight, FileText, Moon, Sun } from 'lucide-react';
import { HERO_MEDIA, PROOF_METRICS } from '../data/content';
import { ResilientImage } from './ResilientImage';
import { CountUp, Reveal } from './Motion';

interface HeroProps {
  theme: 'dark' | 'light';
  onThemeChange: (next: 'dark' | 'light') => void;
  onOpenBrochure: () => void;
}

export function Hero({ theme, onThemeChange, onOpenBrochure }: HeroProps) {
  return (
    <section
      id="top"
      className="pt-8 pb-16 lg:pt-12 lg:pb-24 border-b border-[#DCDFE6] dark:border-[#222630]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Inline hero toolbar: audience note + light/dark mode switch */}
        <div
          style={{ animationDelay: '40ms' }}
          className="nt-hero-enter flex flex-wrap items-center justify-between gap-4 mb-8 lg:mb-10"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] font-medium text-[#525866] dark:text-[#9CA3AF]">
            <span>Embedded QA Consultancy</span>
            <span aria-hidden="true">·</span>
            <span>Enterprise</span>
            <span aria-hidden="true">·</span>
            <span>Supermarkets</span>
            <span aria-hidden="true">·</span>
            <span>Manufacturing Plants</span>
          </div>

          <div
            role="group"
            aria-label="Color theme"
            className="inline-flex items-center p-1 rounded-lg border border-[#DCDFE6] dark:border-[#2A2F3A] bg-[#ECEEF2] dark:bg-[#15171C] shrink-0"
          >
            <button
              type="button"
              onClick={() => onThemeChange('light')}
              aria-pressed={theme === 'light'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                theme === 'light'
                  ? 'bg-[#FFFFFF] text-[#111318] shadow-sm'
                  : 'text-[#525866] dark:text-[#9CA3AF] hover:text-[#111318] dark:hover:text-[#F3F4F6]'
              }`}
            >
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              Light
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('dark')}
              aria-pressed={theme === 'dark'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                theme === 'dark'
                  ? 'bg-[#262A34] text-[#F3F4F6] shadow-sm'
                  : 'text-[#525866] dark:text-[#9CA3AF] hover:text-[#111318] dark:hover:text-[#F3F4F6]'
              }`}
            >
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              Dark
            </button>
          </div>
        </div>

        {/* Balanced 2-column hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <h1
                style={{ animationDelay: '100ms' }}
                className="nt-hero-enter font-display font-bold tracking-tight text-[#111318] dark:text-[#F5F7FA] leading-[1.06] text-[clamp(2.25rem,4vw,3.65rem)] max-w-xl"
              >
                Precision automation for embedded labs, factory floors, and retail ops.
              </h1>
              <p
                style={{ animationDelay: '180ms' }}
                className="nt-hero-enter mt-6 text-base lg:text-[17px] leading-[1.65] text-[#454B57] dark:text-[#A9B0BE] max-w-[56ch]"
              >
                We architect deterministic embedded software test rigs, modular Python and Robot
                Framework suites, and zero-touch Excel pipelines that replace manual QA bottlenecks
                with repeatable, audit-ready workflows.
              </p>
            </div>

            <div
              style={{ animationDelay: '260ms' }}
              className="nt-hero-enter mt-9 flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
              >
                Schedule Technical Audit
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#case-studies"
                className="inline-flex items-center py-2 text-sm font-medium text-[#111318] dark:text-[#E5E7EB] border-b border-[#111318]/40 dark:border-[#A3FF12]/60 hover:border-[#2D7A00] dark:hover:border-[#A3FF12] transition-colors whitespace-nowrap shrink-0"
              >
                Explore Case Studies
              </a>
              <button
                type="button"
                onClick={onOpenBrochure}
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#525866] dark:text-[#9CA3AF] hover:text-[#111318] dark:hover:text-[#A3FF12] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                Brochure
              </button>
            </div>
          </div>

          <div
            style={{ animationDelay: '160ms' }}
            className="nt-hero-media lg:col-span-6 min-h-[280px] sm:min-h-[340px] lg:min-h-[420px]"
          >
            <div className="group relative h-full w-full overflow-hidden rounded-xl border border-[#DCDFE6] dark:border-[#262A33] bg-[#15171C]">
              <ResilientImage
                src={HERO_MEDIA.src}
                alt={HERO_MEDIA.alt}
                fallbackLabel="Embedded Hardware-in-the-Loop Automation Lab"
                className="w-full h-full object-cover object-center lg:h-full transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 text-xs text-white/90">
                <span className="font-medium truncate">
                  HIL &amp; Firmware Regression Lab Engineering
                </span>
                <span className="font-mono tabular-nums text-[#A3FF12] shrink-0">
                  CAN · LIN · SOME/IP · JTAG · SPI
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column proof strip directly below hero split */}
        <div className="mt-12 lg:mt-14 pt-8 border-t border-[#DCDFE6] dark:border-[#222630] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PROOF_METRICS.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 70} className="space-y-1.5">
              <div className="font-display font-bold text-3xl lg:text-[2.15rem] tracking-tight tabular-nums text-[#111318] dark:text-[#F5F7FA]">
                <CountUp value={item.value} />
              </div>
              <p className="text-sm text-[#525866] dark:text-[#9CA3AF] leading-snug max-w-[22ch]">
                {item.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
