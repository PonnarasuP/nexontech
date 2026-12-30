import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Loader2,
  MessageCircle,
} from 'lucide-react';
import { Reveal } from './Motion';
import {
  generateInternshipRefCode,
  GRADUATION_YEARS,
  INTERNSHIP_LIMITS,
  INTERNSHIP_TRACKS,
  INTERVIEW_WINDOWS,
  submitInternshipToFirestore,
  type InternshipTrack,
} from '../services/internships';
import { trackEvent } from '../utils/analytics';

interface RegisteredStudent {
  refCode: string;
  fullName: string;
  email: string;
  phone: string;
  college: string;
  degree: string;
  graduationYear: string;
  track: InternshipTrack;
  interviewWindow: string;
}

const PROCESS_STEPS = [
  {
    index: '01.',
    title: 'Register Online',
    desc: 'Share your branch, graduation year, preferred automation track, and basic skills in under a minute.',
  },
  {
    index: '02.',
    title: 'Attend Interview Call',
    desc: 'Shortlisted students receive a brief 20-minute practical interview invite in their chosen IST window.',
  },
  {
    index: '03.',
    title: 'Hands-On Project Onboarding',
    desc: 'Selected interns work on guided embedded interface, monitoring, Python, Excel, or web automation tasks.',
  },
];

const TRACK_DETAILS: Record<InternshipTrack, string> = {
  'Embedded SW & HIL/SIL Testing':
    'CAN, LIN, SOME/IP, RS232, JTAG, SPI, CANoe/CAPL basics, and hardware-in-the-loop test execution.',
  'Python & Test Frameworks':
    'Modular Pytest/Robot architectures, fixture isolation, serial drivers, and automated CI reporting.',
  'Excel & Web Workflow Automation':
    'Power Query, OpenPyXL, VBA/Office Scripts, schema validation, and headless web page automation.',
  'Display & Signal Monitoring':
    'HMI/cluster capture checks, DAQ signal logging, threshold assertions, and automated pass/fail reports.',
};

const STORAGE_KEY = 'nexontech-last-internship';

export function InternshipSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [college, setCollege] = useState('');
  const [degree, setDegree] = useState('');
  const [graduationYear, setGraduationYear] = useState<string>('2026');
  const [track, setTrack] = useState<InternshipTrack>(INTERNSHIP_TRACKS[0]);
  const [skills, setSkills] = useState('');
  const [interviewWindow, setInterviewWindow] = useState<string>(INTERVIEW_WINDOWS[0]);
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [registered, setRegistered] = useState<RegisteredStudent | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as RegisteredStudent) : null;
    } catch {
      return null;
    }
  });

  const validate = () => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < INTERNSHIP_LIMITS.fullNameMin) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.trim().length < INTERNSHIP_LIMITS.phoneMin) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (college.trim().length < INTERNSHIP_LIMITS.collegeMin) {
      next.college = 'Please enter your college or institution name.';
    }
    if (degree.trim().length < INTERNSHIP_LIMITS.degreeMin) {
      next.degree = 'Please enter your degree & branch (e.g., B.E. ECE).';
    }
    if (skills.trim().length < INTERNSHIP_LIMITS.skillsMin) {
      next.skills = 'List at least one skill, language, or tool you know.';
    }
    if (
      portfolioUrl.trim().length > 0 &&
      !/^https?:\/\/.+/i.test(portfolioUrl.trim())
    ) {
      next.portfolioUrl = 'Include https:// for your GitHub or LinkedIn link.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !validate()) return;

    setSubmitting(true);
    setSubmitError('');
    const refCode = generateInternshipRefCode();

    try {
      await submitInternshipToFirestore({
        refCode,
        fullName,
        email,
        phone,
        college,
        degree,
        graduationYear,
        track,
        skills,
        interviewWindow,
        portfolioUrl,
        note,
      });

      const summary: RegisteredStudent = {
        refCode,
        fullName: fullName.trim().slice(0, INTERNSHIP_LIMITS.fullNameMax),
        email: email.trim().slice(0, INTERNSHIP_LIMITS.emailMax),
        phone: phone.trim().slice(0, INTERNSHIP_LIMITS.phoneMax),
        college: college.trim().slice(0, INTERNSHIP_LIMITS.collegeMax),
        degree: degree.trim().slice(0, INTERNSHIP_LIMITS.degreeMax),
        graduationYear,
        track,
        interviewWindow,
      };

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(summary));
      } catch {
        // Ignore storage errors
      }

      trackEvent('internship_registered', {
        track,
        graduation_year: graduationYear,
      });

      setRegistered(summary);
      setFullName('');
      setEmail('');
      setPhone('');
      setCollege('');
      setDegree('');
      setSkills('');
      setPortfolioUrl('');
      setNote('');
      setErrors({});
    } catch {
      setSubmitError(
        'Could not save your registration right now. Please try again or reach us on WhatsApp (+91 99627 83386).'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setRegistered(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      id="internships"
      className="py-20 lg:py-28 border-b border-[#DCDFE6] dark:border-[#222630] bg-[#ECEEF2]/45 dark:bg-[#111318]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left column: program overview, steps, tracks */}
          <Reveal direction="left" className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#2D7A00] dark:text-[#A3FF12] mb-2 inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                Student Internship Program
              </p>
              <h2 className="font-display font-bold tracking-tight text-[#111318] dark:text-[#F5F7FA] text-3xl lg:text-[2.35rem] leading-[1.12]">
                Register, get interviewed, and build real automation skills.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                Open to engineering, diploma, CS/IT, and final-year students interested in practical embedded testing, interface automation, Excel pipelines, and web automation.
              </p>
            </div>

            {/* 3-step interview process */}
            <div className="space-y-4 pt-6 border-t border-[#DCDFE6] dark:border-[#242832]">
              <h3 className="font-display font-semibold text-sm text-[#111318] dark:text-[#F5F7FA]">
                Selection &amp; Interview Process
              </h3>
              <ol className="space-y-4">
                {PROCESS_STEPS.map((step) => (
                  <li key={step.index} className="flex gap-3.5 text-sm">
                    <span className="font-mono font-medium tabular-nums text-[#2D7A00] dark:text-[#A3FF12] shrink-0 mt-0.5">
                      {step.index}
                    </span>
                    <div>
                      <p className="font-semibold text-[#111318] dark:text-[#F3F4F6]">
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-[#525866] dark:text-[#9CA3AF] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Available tracks */}
            <div className="space-y-3 pt-6 border-t border-[#DCDFE6] dark:border-[#242832]">
              <h3 className="font-display font-semibold text-sm text-[#111318] dark:text-[#F5F7FA]">
                Available Internship Tracks
              </h3>
              <div className="space-y-3">
                {INTERNSHIP_TRACKS.map((item) => (
                  <div
                    key={item}
                    className="text-sm pb-3 border-b border-[#DCDFE6]/70 dark:border-[#20242E] last:border-b-0 last:pb-0"
                  >
                    <p className="font-medium text-[#111318] dark:text-[#E5E7EB]">
                      {item}
                    </p>
                    <p className="mt-0.5 text-xs text-[#525866] dark:text-[#9CA3AF] leading-relaxed">
                      {TRACK_DETAILS[item]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right column: student registration form */}
          <Reveal delay={90} className="lg:col-span-7">
            <div className="rounded-xl border border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF] dark:bg-[#15171C] p-6 sm:p-8 lg:p-10">
              {registered ? (
                <div className="nt-card-enter space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#2D7A00] dark:text-[#A3FF12] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display font-bold text-2xl text-[#111318] dark:text-[#F5F7FA]">
                        Registration Saved for Interview
                      </h3>
                      <p className="mt-1.5 text-sm text-[#525866] dark:text-[#9CA3AF]">
                        Thank you, {registered.fullName}. Your internship registration is saved securely with reference{' '}
                        <span className="font-mono text-[#111318] dark:text-[#F3F4F6]">
                          {registered.refCode}
                        </span>
                        . Shortlisted candidates will be contacted in their preferred IST interview window.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#ECEEF2] dark:border-[#222630] text-sm">
                    <div>
                      <dt className="text-xs text-[#525866] dark:text-[#9CA3AF]">College</dt>
                      <dd className="font-medium text-[#111318] dark:text-[#F3F4F6] mt-0.5">
                        {registered.college}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                        Degree &amp; Batch
                      </dt>
                      <dd className="font-medium text-[#111318] dark:text-[#F3F4F6] mt-0.5">
                        {registered.degree} · {registered.graduationYear}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#525866] dark:text-[#9CA3AF]">Selected Track</dt>
                      <dd className="font-medium text-[#111318] dark:text-[#F3F4F6] mt-0.5">
                        {registered.track}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                        Interview Window
                      </dt>
                      <dd className="font-mono text-xs text-[#2D7A00] dark:text-[#A3FF12] mt-1">
                        {registered.interviewWindow}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`https://wa.me/919962783386?text=${encodeURIComponent(
                        `Hello NexonTech, I registered for the Internship Program (${registered.refCode}).\nName: ${registered.fullName}\nCollege: ${registered.college}\nDegree/Batch: ${registered.degree} (${registered.graduationYear})\nTrack: ${registered.track}\nPreferred Interview Slot: ${registered.interviewWindow}\nEmail: ${registered.email}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Confirm Slot on WhatsApp
                    </a>
                    <a
                      href={`mailto:nexontech.solution@gmail.com?subject=${encodeURIComponent(
                        `Internship Registration ${registered.refCode} – ${registered.fullName}`
                      )}&body=${encodeURIComponent(
                        `Name: ${registered.fullName}\nCollege: ${registered.college}\nDegree: ${registered.degree} (${registered.graduationYear})\nTrack: ${registered.track}\nPreferred Interview Window: ${registered.interviewWindow}\nPhone: ${registered.phone}\nEmail: ${registered.email}`
                      )}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] text-[#111318] dark:text-[#F3F4F6] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors"
                    >
                      Email Coordinator
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2.5 text-sm font-medium text-[#525866] dark:text-[#9CA3AF] hover:text-[#111318] dark:hover:text-[#F3F4F6] transition-colors cursor-pointer"
                    >
                      Register Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="pb-3 border-b border-[#ECEEF2] dark:border-[#222630]">
                    <h3 className="font-display font-bold text-xl text-[#111318] dark:text-[#F5F7FA]">
                      Internship Registration &amp; Interview Request
                    </h3>
                    <p className="mt-1 text-xs text-[#525866] dark:text-[#9CA3AF]">
                      Coimbatore / Remote · Details are stored privately for interview scheduling only.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="intern-name"
                        className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1"
                      >
                        Full Name
                      </label>
                      <input
                        id="intern-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="intern-email"
                        className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1"
                      >
                        Email Address
                      </label>
                      <input
                        id="intern-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="student@college.edu"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="intern-phone"
                        className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1"
                      >
                        WhatsApp / Mobile Number
                      </label>
                      <input
                        id="intern-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="intern-year"
                        className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1"
                      >
                        Graduation Year
                      </label>
                      <select
                        id="intern-year"
                        value={graduationYear}
                        onChange={(e) => setGraduationYear(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                      >
                        {GRADUATION_YEARS.map((yr) => (
                          <option key={yr} value={yr}>
                            {yr}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="intern-college"
                        className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1"
                      >
                        College / Institution
                      </label>
                      <input
                        id="intern-college"
                        type="text"
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        placeholder="College name & city"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                      />
                      {errors.college && (
                        <p className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                          {errors.college}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="intern-degree"
                        className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1"
                      >
                        Degree &amp; Department
                      </label>
                      <input
                        id="intern-degree"
                        type="text"
                        value={degree}
                        onChange={(e) => setDegree(e.target.value)}
                        placeholder="e.g., B.E. ECE / B.Tech IT / MCA"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                      />
                      {errors.degree && (
                        <p className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                          {errors.degree}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="intern-track"
                        className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1"
                      >
                        Preferred Internship Track
                      </label>
                      <select
                        id="intern-track"
                        value={track}
                        onChange={(e) => setTrack(e.target.value as InternshipTrack)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                      >
                        {INTERNSHIP_TRACKS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="intern-window"
                        className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1"
                      >
                        Preferred Interview Window
                      </label>
                      <select
                        id="intern-window"
                        value={interviewWindow}
                        onChange={(e) => setInterviewWindow(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                      >
                        {INTERVIEW_WINDOWS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="intern-skills"
                      className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1"
                    >
                      Current Skills / Languages / Tools
                    </label>
                    <input
                      id="intern-skills"
                      type="text"
                      value={skills}
                      onChange={(e) => setSkills(e.target.value)}
                      placeholder="e.g., C, Python, STM32, Excel, HTML/JS, Arduino"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                    />
                    {errors.skills && (
                      <p className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                        {errors.skills}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="intern-portfolio"
                      className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1"
                    >
                      GitHub or LinkedIn URL{' '}
                      <span className="font-normal text-[#6B7280] dark:text-[#8E96A4]">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="intern-portfolio"
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://github.com/username or https://linkedin.com/in/..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                    />
                    {errors.portfolioUrl && (
                      <p className="mt-1 text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                        {errors.portfolioUrl}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="intern-note"
                      className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1"
                    >
                      Mini-Project or Learning Goal{' '}
                      <span className="font-normal text-[#6B7280] dark:text-[#8E96A4]">
                        (Optional)
                      </span>
                    </label>
                    <textarea
                      id="intern-note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Briefly share any project you built or what you want to learn during the internship..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors resize-y"
                    />
                  </div>

                  {submitError && (
                    <p className="text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                      {submitError}
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#525866] dark:text-[#9CA3AF]">
                      Shortlisted students are contacted for a brief interview.
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          Registering...
                        </>
                      ) : (
                        <>
                          Register for Interview
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </>
                      )}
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
