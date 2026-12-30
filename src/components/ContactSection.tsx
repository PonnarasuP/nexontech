import { useEffect, useState } from 'react';
import { CheckCircle2, Linkedin, Mail, MessageCircle, ArrowRight } from 'lucide-react';
import { Reveal } from './Motion';

export interface SubmittedInquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  sector: string;
  focus: string;
  message: string;
  submittedAt: string;
}

interface ContactSectionProps {
  prefill: { sector: string; context: string; focus?: string; isProduct?: boolean } | null;
  onClearPrefill: () => void;
}

const STORAGE_KEY = 'nexontech-last-inquiry';

const SECTORS = [
  'Manufacturing Plant',
  'Supermarket / Retail Chain',
  'Enterprise Engineering',
  'Automotive / Industrial OEM',
];

const FOCUS_AREAS = [
  'Embedded SW Automation Testing',
  'Test Automation Framework Architecture',
  'Excel Sheet & Reporting Automation',
  'End-to-End QA Audit',
];

export function ContactSection({ prefill, onClearPrefill }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [sector, setSector] = useState(SECTORS[0]);
  const [focus, setFocus] = useState(FOCUS_AREAS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SubmittedInquiry) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!prefill) return;
    if (SECTORS.includes(prefill.sector)) {
      setSector(prefill.sector);
    } else if (prefill.sector === 'Manufacturing') {
      setSector('Manufacturing Plant');
    } else if (prefill.sector === 'Supermarkets') {
      setSector('Supermarket / Retail Chain');
    } else {
      setSector('Enterprise Engineering');
    }

    if (prefill.focus && FOCUS_AREAS.includes(prefill.focus)) {
      setFocus(prefill.focus);
    } else if (prefill.sector === 'Supermarkets') {
      setFocus('Excel Sheet & Reporting Automation');
    } else if (prefill.sector === 'Enterprise') {
      setFocus('Test Automation Framework Architecture');
    } else {
      setFocus('Embedded SW Automation Testing');
    }

    setMessage(
      prefill.isProduct
        ? `Hi NexonTech, I would like to ask for a free demo of "${prefill.context}". Our requirement involves `
        : `Interested in exploring a similar engagement to: "${prefill.context}". Our current challenge involves `
    );
    setSubmitted(null);
    onClearPrefill();
  }, [prefill, onClearPrefill]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid work email address.';
    }
    if (company.trim().length < 2) {
      next.company = 'Please include your company or plant name.';
    }
    if (message.trim().length < 15) {
      next.message = 'Please share a brief note about your workflow (at least 15 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const entry: SubmittedInquiry = {
      id: `NT-${Date.now().toString().slice(-6)}`,
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      sector,
      focus,
      message: message.trim(),
      submittedAt: new Date().toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    } catch {
      // Ignore storage quota errors
    }

    setSubmitted(entry);
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
    setErrors({});
  };

  const handleStartNew = () => {
    setSubmitted(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-[#ECEEF2]/60 dark:bg-[#121419]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left column: consulting context */}
          <Reveal direction="left" className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#2D7A00] dark:text-[#A3FF12] mb-2">
                Start a Conversation
              </p>
              <h2 className="font-display font-bold tracking-tight text-[#111318] dark:text-[#F5F7FA] text-3xl lg:text-[2.5rem] leading-[1.12]">
                Book a focused automation audit.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                Send a short summary of your current embedded test bench, framework bottlenecks, or manual Excel workflows. An automation architect replies within one business day.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#DCDFE6] dark:border-[#242832]">
              <div className="flex items-start gap-3">
                <Mail
                  className="w-5 h-5 text-[#2D7A00] dark:text-[#A3FF12] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs font-medium text-[#525866] dark:text-[#9CA3AF]">
                    Direct Email
                  </div>
                  <a
                    href="mailto:nexontech.solution@gmail.com"
                    className="text-base font-medium text-[#111318] dark:text-[#F3F4F6] hover:text-[#2D7A00] dark:hover:text-[#A3FF12] transition-colors break-all"
                  >
                    nexontech.solution@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle
                  className="w-5 h-5 text-[#2D7A00] dark:text-[#A3FF12] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs font-medium text-[#525866] dark:text-[#9CA3AF]">
                    WhatsApp · Coimbatore, India (IST)
                  </div>
                  <a
                    href="https://wa.me/919962783386"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono tabular-nums text-base font-medium text-[#111318] dark:text-[#F3F4F6] hover:text-[#2D7A00] dark:hover:text-[#A3FF12] transition-colors"
                  >
                    +91 99627 83386
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Linkedin
                  className="w-5 h-5 text-[#2D7A00] dark:text-[#A3FF12] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs font-medium text-[#525866] dark:text-[#9CA3AF]">
                    Founder Profile
                  </div>
                  <a
                    href="https://www.linkedin.com/in/ponnarasu-periyasamy-4b3b7145/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-medium text-[#111318] dark:text-[#F3F4F6] hover:text-[#2D7A00] dark:hover:text-[#A3FF12] transition-colors"
                  >
                    Ponnarasu Periyasamy on LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-[#DCDFE6] dark:border-[#242832] text-sm">
              <p className="font-display font-semibold text-[#111318] dark:text-[#F5F7FA]">
                What we review in the first 30 minutes
              </p>
              <ul className="space-y-2 text-[#525866] dark:text-[#9CA3AF]">
                <li className="flex gap-2.5">
                  <span aria-hidden="true" className="font-mono text-[#2D7A00] dark:text-[#A3FF12]">
                    —
                  </span>
                  <span>Current hardware rig, CI pipeline, or workbook failure points</span>
                </li>
                <li className="flex gap-2.5">
                  <span aria-hidden="true" className="font-mono text-[#2D7A00] dark:text-[#A3FF12]">
                    —
                  </span>
                  <span>Estimated engineering or operations hours recoverable per month</span>
                </li>
                <li className="flex gap-2.5">
                  <span aria-hidden="true" className="font-mono text-[#2D7A00] dark:text-[#A3FF12]">
                    —
                  </span>
                  <span>Recommended pilot scope, tooling stack, and custom rollout plan</span>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Right column: minimalist contact form */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="rounded-xl border border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF] dark:bg-[#15171C] p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="nt-card-enter space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#2D7A00] dark:text-[#A3FF12] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display font-bold text-2xl text-[#111318] dark:text-[#F5F7FA]">
                        Inquiry Saved &amp; Ready
                      </h3>
                      <p className="mt-1.5 text-sm text-[#525866] dark:text-[#9CA3AF]">
                        Thank you, {submitted.name}. Your brief has been recorded locally as reference{' '}
                        <span className="font-mono text-[#111318] dark:text-[#F3F4F6]">
                          {submitted.id}
                        </span>
                        . You can also send it straight to our inbox below.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#ECEEF2] dark:border-[#222630] text-sm">
                    <div>
                      <dt className="text-xs text-[#525866] dark:text-[#9CA3AF]">Company</dt>
                      <dd className="font-medium text-[#111318] dark:text-[#F3F4F6] mt-0.5">
                        {submitted.company}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#525866] dark:text-[#9CA3AF]">Sector</dt>
                      <dd className="font-medium text-[#111318] dark:text-[#F3F4F6] mt-0.5">
                        {submitted.sector}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#525866] dark:text-[#9CA3AF]">Primary Focus</dt>
                      <dd className="font-medium text-[#111318] dark:text-[#F3F4F6] mt-0.5">
                        {submitted.focus}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#525866] dark:text-[#9CA3AF]">Project Summary</dt>
                      <dd className="text-[#454B57] dark:text-[#C5CBD6] mt-1 leading-relaxed">
                        {submitted.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`https://wa.me/919962783386?text=${encodeURIComponent(
                        `Hello NexonTech, I submitted inquiry ${submitted.id}.\nName: ${submitted.name}\nCompany: ${submitted.company}\nSector: ${submitted.sector}\nFocus: ${submitted.focus}\n\n${submitted.message}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={`mailto:nexontech.solution@gmail.com?subject=${encodeURIComponent(
                        `Automation Inquiry: ${submitted.company} (${submitted.focus})`
                      )}&body=${encodeURIComponent(
                        `Name: ${submitted.name}\nEmail: ${submitted.email}\nCompany: ${submitted.company}\nSector: ${submitted.sector}\nFocus: ${submitted.focus}\n\n${submitted.message}`
                      )}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] text-[#111318] dark:text-[#F3F4F6] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors"
                    >
                      Open in Email
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleStartNew}
                      className="px-4 py-2.5 text-sm font-medium text-[#525866] dark:text-[#9CA3AF] hover:text-[#111318] dark:hover:text-[#F3F4F6] transition-colors cursor-pointer"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#111318] dark:text-[#E5E7EB] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Marcus Lindholm"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#111318] dark:text-[#E5E7EB] mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-medium text-[#111318] dark:text-[#E5E7EB] mb-1.5"
                      >
                        Company / Facility
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Keller Precision Controls"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                      />
                      {errors.company && (
                        <p className="mt-1.5 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-sector"
                        className="block text-sm font-medium text-[#111318] dark:text-[#E5E7EB] mb-1.5"
                      >
                        Industry Sector
                      </label>
                      <select
                        id="contact-sector"
                        value={sector}
                        onChange={(e) => setSector(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                      >
                        {SECTORS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-focus"
                      className="block text-sm font-medium text-[#111318] dark:text-[#E5E7EB] mb-1.5"
                    >
                      Primary Automation Focus
                    </label>
                    <select
                      id="contact-focus"
                      value={focus}
                      onChange={(e) => setFocus(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                    >
                      {FOCUS_AREAS.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#111318] dark:text-[#E5E7EB] mb-1.5"
                    >
                      Project Scope &amp; Bottleneck
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe your test bench hardware, current scripting stack, or daily spreadsheet reconciliation volume..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                      Typical response within 1 business day.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] active:scale-[0.98] transition-all cursor-pointer"
                    >
                      Submit Inquiry
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
