import { ArrowUpRight, GraduationCap, Linkedin, MapPin, MessageCircle } from 'lucide-react';
import { CountUp, Reveal } from './Motion';

const LINKEDIN_URL = 'https://www.linkedin.com/in/ponnarasu-periyasamy-4b3b7145/';

const EMBEDDED_INTERFACES = [
  'CAN',
  'LIN',
  'SOME/IP',
  'RS232',
  'JTAG',
  'SPI',
  'UART',
  'All Embedded Interfaces',
];

const CORE_SKILLS = [
  'Display Monitoring & Automation',
  'Signal Monitoring & Automation',
  'Excel Automation',
  'Web Page Automation',
  'Python Automation',
  'CANoe',
  'CAPL',
  'vTESTstudio',
  'NI DAQ',
  'Automotive Test & Validation',
  'Test Planning',
  'MSME Software Automation',
];

export function FounderProfile() {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 border-b border-[#DCDFE6] dark:border-[#222630]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal
          direction="scale"
          className="rounded-xl border border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF] dark:bg-[#15171C] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left column: identity, quick stats, education */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-start gap-5">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl border border-[#DCDFE6] dark:border-[#2E3441] bg-[#ECEEF2] dark:bg-[#0E0F12] overflow-hidden shrink-0">
                  <img
                    src="/assets/aistudio/1517418900476_32d5973b.jfif"
                    alt="Ponnarasu Periyasamy, Founder and Architect at NexonTech Solutions"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div>
                  <p className="text-xs font-medium text-[#2D7A00] dark:text-[#A3FF12] mb-1">
                    Founder &amp; Principal Consultant
                  </p>
                  <h2 className="font-display font-bold tracking-tight text-2xl sm:text-3xl text-[#111318] dark:text-[#F5F7FA] leading-tight">
                    Ponnarasu Periyasamy
                  </h2>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-[#525866] dark:text-[#9CA3AF]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    Coimbatore, Tamil Nadu, India
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#ECEEF2] dark:border-[#222630]">
                <div>
                  <div className="font-display font-bold text-2xl tabular-nums text-[#111318] dark:text-[#F5F7FA]">
                    <CountUp value="18 yrs" />
                  </div>
                  <div className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                    Embedded &amp; automation experience
                  </div>
                </div>
                <div>
                  <div className="font-display font-bold text-2xl tabular-nums text-[#111318] dark:text-[#F5F7FA]">
                    <CountUp value="500+" />
                  </div>
                  <div className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                    Verified LinkedIn connections
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <GraduationCap
                  className="w-5 h-5 text-[#2D7A00] dark:text-[#A3FF12] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="text-sm">
                  <div className="font-semibold text-[#111318] dark:text-[#F5F7FA]">
                    Mepco Schlenk Engineering College
                  </div>
                  <div className="text-[#525866] dark:text-[#9CA3AF]">
                    B.E., Electrical, Electronics &amp; Communications Engineering ·{' '}
                    <span className="tabular-nums">2006 – 2009</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column: overview, core specializations, LinkedIn CTA */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-[15px] sm:text-base leading-[1.72] text-[#3F4552] dark:text-[#CBD2DF] max-w-[65ch]">
                Architect with 18 years of automotive, embedded validation, and engineering automation experience. I help engineering teams, manufacturing plants, and MSMEs simplify complex workflows through Python automation, scalable test frameworks, and practical custom software solutions.
              </p>

              <p className="text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF] max-w-[65ch]">
                Interested in viewing my full professional background and experience? Visit my LinkedIn profile directly using the button below.
              </p>

              <div className="pt-5 border-t border-[#ECEEF2] dark:border-[#222630] space-y-4">
                <div>
                  <h3 className="text-xs font-medium text-[#525866] dark:text-[#9CA3AF] mb-1.5">
                    Embedded Interface Expertise
                  </h3>
                  <p className="font-mono text-xs sm:text-sm font-medium text-[#2D7A00] dark:text-[#A3FF12] leading-relaxed">
                    {EMBEDDED_INTERFACES.join(' · ')}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-medium text-[#525866] dark:text-[#9CA3AF] mb-1.5">
                    Automation Domains &amp; Tools
                  </h3>
                  <p className="text-sm font-medium text-[#111318] dark:text-[#E5E7EB] leading-relaxed">
                    {CORE_SKILLS.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  View Full Profile on LinkedIn
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="https://wa.me/919962783386?text=Hello%20Ponnarasu%2C%20I%20would%20like%20to%20ask%20for%20a%20free%20demo%20and%20discuss%20our%20automation%20needs."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] text-[#111318] dark:text-[#F3F4F6] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Ask for Free Demo
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
