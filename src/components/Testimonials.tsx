import { TESTIMONIALS } from '../data/content';
import { Reveal } from './Motion';

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28 border-b border-[#DCDFE6] dark:border-[#222630] bg-[#ECEEF2]/60 dark:bg-[#121419]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal className="max-w-xl mb-12 lg:mb-14">
          <p className="text-sm font-medium text-[#2D7A00] dark:text-[#A3FF12] mb-2">
            Client Perspectives
          </p>
          <h2 className="font-display font-bold tracking-tight text-[#111318] dark:text-[#F5F7FA] text-3xl lg:text-[2.5rem] leading-[1.12]">
            Trusted by plant directors, retail leads, and QA executives.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 90}>
              <figure
                className="h-full nt-card-lift rounded-xl border border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF] dark:bg-[#15171C] p-6 sm:p-8 flex flex-col justify-between hover:border-[#B6BCC8] dark:hover:border-[#39404E]"
              >
              <div>
                <div className="text-xs font-medium text-[#2D7A00] dark:text-[#A3FF12] mb-4">
                  {item.sector}
                </div>
                <blockquote className="text-[15px] leading-[1.68] text-[#282C34] dark:text-[#E5E7EB]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-8 pt-5 border-t border-[#ECEEF2] dark:border-[#222630]">
                <div className="font-display font-semibold text-base text-[#111318] dark:text-[#F5F7FA]">
                  {item.name}
                </div>
                <div className="text-xs sm:text-sm text-[#525866] dark:text-[#9CA3AF] mt-0.5">
                  {item.role} · {item.organization}
                </div>
                <div className="mt-3 font-mono text-xs tabular-nums text-[#2D7A00] dark:text-[#A3FF12]">
                  {item.outcome}
                </div>
              </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
