import { ArrowUpRight, GraduationCap, Linkedin, MapPin, MessageCircle } from 'lucide-react';

const LINKEDIN_URL = 'https://www.linkedin.com/in/ponnarasu-periyasamy-4b3b7145/';

const EXPERIENCE = [
  {
    role: 'Software Test Architect',
    company: 'Bosch',
    period: 'May 2020 – Present',
    location: 'Tamil Nadu, India',
    detail: 'Test architecture, test automation frameworks, and Python engineering automation.',
  },
  {
    role: 'Senior Software Design Engineer',
    company: 'Visteon Corporation',
    period: 'Aug 2014 – Mar 2020',
    location: 'Greater Chennai Area',
    detail: 'Automotive Lead Infotainment Validation Engineer and project management.',
  },
  {
    role: 'Sr. Software Engineer',
    company: 'Ford Motor Company',
    period: 'Dec 2013 – Aug 2014',
    location: 'India',
    detail: 'Automotive infotainment validation engineering.',
  },
  {
    role: 'R&D Engineer',
    company: 'Spectrum Electra Technologies',
    period: 'Jul 2009 – May 2011',
    location: 'India',
    detail: 'Power electronics, SMPS design, and microcontroller project development and validation.',
  },
];

const CORE_SKILLS = [
  'Python Automation',
  'CANoe',
  'CAPL',
  'vTESTstudio',
  'NI DAQ',
  'Automotive Test & Validation',
  'Test Planning',
  'Engineering Automation',
  'Excel & MSME Automation',
];

export function FounderProfile() {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 border-b border-[#DCDFE6] dark:border-[#222630]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="rounded-xl border border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF] dark:bg-[#15171C] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left column: identity, summary, education, CTAs */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-start gap-5">
                <div
                  aria-hidden="true"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl border border-[#DCDFE6] dark:border-[#2E3441] bg-[#ECEEF2] dark:bg-[#0E0F12] flex items-center justify-center shrink-0"
                >
                  <span className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#111318] dark:text-[#A3FF12]">
                    PP
                  </span>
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

              <p className="text-[15px] leading-[1.7] text-[#3F4552] dark:text-[#CBD2DF]">
                Software Test Architect with 15+ years of automotive and embedded engineering experience across Bosch, Visteon, Ford, and power electronics R&amp;D. I help engineering teams, manufacturing plants, and MSMEs simplify complex workflows through Python automation, test engineering frameworks, and practical software solutions.
              </p>

              {/* Quick credential facts */}
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#ECEEF2] dark:border-[#222630]">
                <div>
                  <div className="font-display font-bold text-2xl tabular-nums text-[#111318] dark:text-[#F5F7FA]">
                    15+ yrs
                  </div>
                  <div className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                    Automotive &amp; R&amp;D experience
                  </div>
                </div>
                <div>
                  <div className="font-display font-bold text-2xl tabular-nums text-[#111318] dark:text-[#F5F7FA]">
                    500+
                  </div>
                  <div className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                    Verified LinkedIn connections
                  </div>
                </div>
              </div>

              {/* Education */}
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

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  View LinkedIn Profile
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

            {/* Right column: Career timeline & core expertise */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h3 className="font-display font-semibold text-lg text-[#111318] dark:text-[#F5F7FA] mb-4">
                  Career Track Record
                </h3>
                <div className="divide-y divide-[#ECEEF2] dark:divide-[#222630] border-y border-[#ECEEF2] dark:border-[#222630]">
                  {EXPERIENCE.map((item) => (
                    <div
                      key={`${item.company}-${item.period}`}
                      className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-6"
                    >
                      <div className="space-y-1">
                        <div className="font-display font-semibold text-base text-[#111318] dark:text-[#F5F7FA]">
                          {item.role}
                        </div>
                        <div className="text-sm font-medium text-[#2D7A00] dark:text-[#A3FF12]">
                          {item.company}
                          <span className="font-normal text-[#525866] dark:text-[#9CA3AF]">
                            {' '}
                            · {item.location}
                          </span>
                        </div>
                        <p className="text-sm text-[#525866] dark:text-[#9CA3AF] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                      <div className="font-mono text-xs tabular-nums text-[#525866] dark:text-[#9CA3AF] whitespace-nowrap shrink-0 sm:pt-1">
                        {item.period}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-medium text-[#525866] dark:text-[#9CA3AF] mb-2">
                  Verified Tools &amp; Engineering Specializations
                </h3>
                <p className="text-sm font-medium text-[#111318] dark:text-[#E5E7EB] leading-relaxed">
                  {CORE_SKILLS.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
