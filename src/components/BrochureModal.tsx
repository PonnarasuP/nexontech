import { Download, Linkedin, Mail, MapPin, MessageCircle, Printer, X } from 'lucide-react';
import { CAPABILITIES, PRODUCTS, PROOF_METRICS, type ProductCategory } from '../data/content';
import { BrandLogo } from './BrandLogo';
import { trackEvent } from '../utils/analytics';

interface BrochureModalProps {
  open: boolean;
  onClose: () => void;
}

const PRODUCT_GROUPS: ProductCategory[] = [
  'Billing & Retail',
  'Excel Automation',
  'Trading & Finance',
  'Embedded & Plant',
];

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildDownloadableHtml(): string {
  const metricsHtml = PROOF_METRICS.map(
    (m) => `<div class="metric"><strong>${escapeHtml(m.value)}</strong><span>${escapeHtml(m.label)}</span></div>`
  ).join('');

  const capabilitiesHtml = CAPABILITIES.map(
    (c) => `
      <div class="cap">
        <div class="cap-head"><span class="idx">${escapeHtml(c.index)}</span><span class="sec">${escapeHtml(c.sectors)}</span></div>
        <h3>${escapeHtml(c.title)}</h3>
        <p>${escapeHtml(c.description)}</p>
        <ul>${c.outcomes.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}</ul>
      </div>`
  ).join('');

  const productsHtml = PRODUCT_GROUPS.map((cat) => {
    const items = PRODUCTS.filter((p) => p.category === cat);
    return `
      <div class="group">
        <h3>${escapeHtml(cat)}</h3>
        <table>
          <thead><tr><th>#</th><th>Solution</th><th>Best For</th><th>Deployment</th><th>Pricing</th></tr></thead>
          <tbody>
            ${items
              .map(
                (p) =>
                  `<tr><td>${escapeHtml(p.index)}</td><td><strong>${escapeHtml(p.name)}</strong><br/><span class="muted">${escapeHtml(p.summary)}</span></td><td>${escapeHtml(p.target)}</td><td>${escapeHtml(p.deployment)}</td><td>Ask for Free Demo</td></tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>`;
  }).join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>NexonTech Solutions — Company Brochure</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #111318; margin: 0; padding: 36px; line-height: 1.5; background: #fff; }
    .wrap { max-width: 900px; margin: 0 auto; }
    header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #111318; padding-bottom: 20px; margin-bottom: 24px; gap: 20px; }
    .brand { display: flex; align-items: center; gap: 12px; }
    .mark { width: 42px; height: 42px; border-radius: 10px; background: #12141a; color: #a3ff12; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 20px; }
    h1 { font-size: 22px; margin: 0; letter-spacing: -0.02em; }
    .sub { font-size: 12px; color: #525866; margin: 2px 0 0; }
    .contact { font-size: 12px; text-align: right; color: #323741; }
    .metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin: 22px 0 28px; }
    .metric { border: 1px solid #dcdfe6; border-radius: 8px; padding: 14px; }
    .metric strong { display: block; font-size: 22px; color: #111318; }
    .metric span { font-size: 11px; color: #525866; }
    h2 { font-size: 16px; border-bottom: 1px solid #dcdfe6; padding-bottom: 6px; margin: 28px 0 14px; text-transform: uppercase; letter-spacing: 0.04em; color: #2d7a00; }
    .caps { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .cap { border: 1px solid #dcdfe6; border-radius: 8px; padding: 14px; break-inside: avoid; }
    .cap-head { display: flex; justify-content: space-between; font-size: 11px; color: #525866; margin-bottom: 6px; }
    .idx { color: #2d7a00; font-family: monospace; font-weight: 600; }
    .cap h3 { margin: 0 0 6px; font-size: 15px; }
    .cap p { margin: 0 0 8px; font-size: 12px; color: #454b57; }
    .cap ul { margin: 0; padding-left: 16px; font-size: 11.5px; color: #323741; }
    .group { margin-bottom: 18px; break-inside: avoid; }
    .group h3 { font-size: 14px; margin: 0 0 8px; }
    table { width: 100%; border-collapse: collapse; font-size: 11px; }
    th, td { border: 1px solid #dcdfe6; padding: 8px; text-align: left; vertical-align: top; }
    th { background: #f4f5f7; font-weight: 600; }
    .muted { color: #525866; font-size: 10.5px; }
    .founder { border: 1px solid #dcdfe6; border-radius: 8px; padding: 16px; background: #f9fafb; margin-top: 24px; break-inside: avoid; }
    footer { margin-top: 28px; padding-top: 14px; border-top: 1px solid #dcdfe6; font-size: 11px; color: #525866; display: flex; justify-content: space-between; }
    @media print { body { padding: 12mm; } }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="brand">
        <div class="mark">N</div>
        <div>
          <h1>NexonTech Solutions</h1>
          <p class="sub">Embedded SW Automation · Test Frameworks · Excel &amp; MSME Software</p>
        </div>
      </div>
      <div class="contact">
        <div>Coimbatore, Tamil Nadu, India</div>
        <div>nexontech.solution@gmail.com</div>
        <div>WhatsApp: +91 99627 83386</div>
      </div>
    </header>
    <p style="font-size:13.5px;color:#323741;">Precision automation engineering for embedded hardware labs, manufacturing plants, supermarkets, and Indian MSMEs. Every solution is customized to your workflow—ask for a free demo for tailored scope and quote.</p>
    <div class="metrics">${metricsHtml}</div>
    <h2>Core Engineering Capabilities</h2>
    <div class="caps">${capabilitiesHtml}</div>
    <h2>16 Ready-to-Customize SSI &amp; MSME Solutions</h2>
    ${productsHtml}
    <div class="founder">
      <strong>Founder &amp; Principal Consultant: Ponnarasu Periyasamy</strong><br/>
      <span class="muted">Architect · 18 years in automotive, embedded validation &amp; engineering automation · B.E. ECE, Mepco Schlenk Engineering College (2006–2009) · Coimbatore, Tamil Nadu, India</span><br/>
      <span class="muted">Interfaces: CAN · LIN · SOME/IP · RS232 · JTAG · SPI · All Embedded Interfaces | Expertise: Display Monitoring, Signal Monitoring, Excel Automation, Web Page Automation</span><br/>
      <span style="font-size:11.5px;">LinkedIn: https://www.linkedin.com/in/ponnarasu-periyasamy-4b3b7145/</span>
    </div>
    <footer>
      <span>© ${new Date().getFullYear()} NexonTech Solutions</span>
      <span>Pricing &amp; rollout customized after a free demo · +91 99627 83386</span>
    </footer>
  </div>
</body>
</html>`;
}

export function BrochureModal({ open, onClose }: BrochureModalProps) {
  if (!open) return null;

  const handlePrint = () => {
    trackEvent('brochure_printed');
    window.print();
  };

  const handleDownloadHtml = () => {
    trackEvent('brochure_downloaded');
    const html = buildDownloadableHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'NexonTech-Solutions-Brochure.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochure-modal-title"
      className="nt-brochure-overlay nt-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="nt-brochure-print nt-modal-panel relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#DCDFE6] dark:border-[#2C3240] bg-[#FFFFFF] dark:bg-[#13151B] text-[#111318] dark:text-[#F3F4F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky screen-only action toolbar */}
        <div className="nt-no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF]/95 dark:bg-[#13151B]/95 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-sm font-medium text-[#111318] dark:text-[#F5F7FA]">
            <span>NexonTech Company Brochure</span>
            <span aria-hidden="true" className="text-[#8E96A4]">·</span>
            <span className="text-xs font-normal text-[#525866] dark:text-[#9CA3AF]">
              A4 Print-Ready
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              Save / Print PDF
            </button>
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] text-[#111318] dark:text-[#F3F4F6] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download (.html)
            </button>
            <button
              type="button"
              aria-label="Close brochure preview"
              onClick={onClose}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable brochure document */}
        <div className="p-6 sm:p-10 space-y-8">
          <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b-2 border-[#111318] dark:border-[#A3FF12]/60">
            <div className="space-y-2">
              <BrandLogo size="md" showSuffix />
              <h2
                id="brochure-modal-title"
                className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#111318] dark:text-[#F5F7FA] pt-1"
              >
                Automation &amp; MSME Software Overview
              </h2>
              <p className="text-sm text-[#525866] dark:text-[#9CA3AF] max-w-lg">
                Deterministic embedded SW testing, scalable test automation frameworks, Excel sheet pipelines, and practical custom tools for factories and retail businesses.
              </p>
            </div>

            <div className="space-y-1.5 text-xs text-[#454B57] dark:text-[#C5CBD6] sm:text-right shrink-0">
              <div className="inline-flex sm:justify-end items-center gap-1.5 font-medium text-[#111318] dark:text-[#F3F4F6]">
                <MapPin className="w-3.5 h-3.5 text-[#2D7A00] dark:text-[#A3FF12]" aria-hidden="true" />
                Coimbatore, Tamil Nadu, India
              </div>
              <div className="flex sm:justify-end items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#2D7A00] dark:text-[#A3FF12]" aria-hidden="true" />
                <span>nexontech.solution@gmail.com</span>
              </div>
              <div className="flex sm:justify-end items-center gap-1.5 font-mono tabular-nums">
                <MessageCircle className="w-3.5 h-3.5 text-[#2D7A00] dark:text-[#A3FF12]" aria-hidden="true" />
                <span>+91 99627 83386</span>
              </div>
            </div>
          </header>

          {/* Metrics band */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {PROOF_METRICS.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-[#DCDFE6] dark:border-[#262A33] p-4"
              >
                <div className="font-display font-bold text-2xl tabular-nums text-[#111318] dark:text-[#A3FF12]">
                  {item.value}
                </div>
                <p className="mt-1 text-xs text-[#525866] dark:text-[#9CA3AF] leading-snug">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* Core capabilities */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-lg text-[#111318] dark:text-[#F5F7FA] pb-2 border-b border-[#ECEEF2] dark:border-[#222630]">
              Core Engineering Capabilities
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.index}
                  className="rounded-lg border border-[#DCDFE6] dark:border-[#262A33] p-4 space-y-2 break-inside-avoid"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#2D7A00] dark:text-[#A3FF12]">
                      {cap.index}
                    </span>
                    <span className="text-[#525866] dark:text-[#9CA3AF] text-right">
                      {cap.sectors}
                    </span>
                  </div>
                  <h4 className="font-display font-semibold text-base text-[#111318] dark:text-[#F5F7FA]">
                    {cap.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#454B57] dark:text-[#B4BBC8]">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Complete 16 MSME products index */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#ECEEF2] dark:border-[#222630]">
              <h3 className="font-display font-bold text-lg text-[#111318] dark:text-[#F5F7FA]">
                16 Ready-to-Customize SSI &amp; MSME Solutions
              </h3>
              <span className="text-xs font-medium text-[#2D7A00] dark:text-[#A3FF12]">
                Pricing &amp; rollout customized after free demo
              </span>
            </div>

            {PRODUCT_GROUPS.map((group) => {
              const items = PRODUCTS.filter((p) => p.category === group);
              return (
                <div key={group} className="space-y-2 break-inside-avoid">
                  <h4 className="font-display font-semibold text-sm text-[#111318] dark:text-[#E5E7EB]">
                    {group}
                  </h4>
                  <div className="overflow-x-auto rounded-lg border border-[#DCDFE6] dark:border-[#262A33]">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-[#F4F5F7] dark:bg-[#191C24] text-[#525866] dark:text-[#9CA3AF]">
                        <tr>
                          <th className="py-2 px-3 font-medium w-10">#</th>
                          <th className="py-2 px-3 font-medium">Solution</th>
                          <th className="py-2 px-3 font-medium hidden sm:table-cell">Best For</th>
                          <th className="py-2 px-3 font-medium hidden md:table-cell">Deployment</th>
                          <th className="py-2 px-3 font-medium text-right whitespace-nowrap">Next Step</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ECEEF2] dark:divide-[#222630]">
                        {items.map((item) => (
                          <tr key={item.id}>
                            <td className="py-2 px-3 font-mono tabular-nums text-[#2D7A00] dark:text-[#A3FF12] align-top">
                              {item.index}
                            </td>
                            <td className="py-2 px-3 align-top">
                              <div className="font-medium text-[#111318] dark:text-[#F3F4F6]">
                                {item.name}
                              </div>
                              <div className="text-[11px] text-[#525866] dark:text-[#9CA3AF] mt-0.5 leading-snug">
                                {item.summary}
                              </div>
                            </td>
                            <td className="py-2 px-3 text-[#454B57] dark:text-[#B4BBC8] align-top hidden sm:table-cell">
                              {item.target}
                            </td>
                            <td className="py-2 px-3 text-[#454B57] dark:text-[#B4BBC8] align-top hidden md:table-cell">
                              {item.deployment}
                            </td>
                            <td className="py-2 px-3 text-right font-medium text-[#2D7A00] dark:text-[#A3FF12] align-top whitespace-nowrap">
                              Free Demo
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Founder summary without past employer names */}
          <div className="rounded-lg border border-[#DCDFE6] dark:border-[#262A33] bg-[#F9FAFB] dark:bg-[#111318] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 break-inside-avoid">
            <div>
              <p className="text-xs font-medium text-[#2D7A00] dark:text-[#A3FF12]">
                Founder &amp; Principal Consultant
              </p>
              <p className="font-display font-bold text-lg text-[#111318] dark:text-[#F5F7FA]">
                Ponnarasu Periyasamy
              </p>
              <p className="text-xs text-[#525866] dark:text-[#9CA3AF] mt-0.5">
                Architect · 18 yrs experience · B.E. ECE, Mepco Schlenk Engineering College (2006–2009)
              </p>
              <p className="text-[11px] font-mono text-[#2D7A00] dark:text-[#A3FF12] mt-1">
                CAN · LIN · SOME/IP · RS232 · JTAG · SPI · Display &amp; Signal Monitoring · Excel &amp; Web Page Automation
              </p>
            </div>
            <a
              href="https://www.linkedin.com/in/ponnarasu-periyasamy-4b3b7145/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] text-[#111318] dark:text-[#F3F4F6] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors shrink-0"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#2D7A00] dark:text-[#A3FF12]" aria-hidden="true" />
              LinkedIn Profile
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
