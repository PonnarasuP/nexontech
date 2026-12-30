import { Moon, Sun } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Reveal } from './Motion';

interface FooterProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenBrochure: () => void;
}

export function Footer({ theme, onToggleTheme, onOpenBrochure }: FooterProps) {
  return (
    <footer className="border-t border-[#DCDFE6] dark:border-[#222630] bg-[#F4F5F7] dark:bg-[#0E0F12] py-12">
      <Reveal className="max-w-[1200px] mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <a
              href="#top"
              aria-label="NexonTech Solutions Home"
              className="inline-flex items-center hover:opacity-90 transition-opacity"
            >
              <BrandLogo size="md" showSuffix />
            </a>
            <p className="mt-1.5 text-sm text-[#525866] dark:text-[#9CA3AF]">
              Embedded SW automation testing, scalable test frameworks, and Excel workflow automation.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#525866] dark:text-[#9CA3AF]"
          >
            <a href="#capabilities" className="hover:text-[#111318] dark:hover:text-[#F3F4F6] transition-colors">
              Capabilities
            </a>
            <a href="#pipeline" className="hover:text-[#111318] dark:hover:text-[#F3F4F6] transition-colors">
              HIL/SIL Pipeline
            </a>
            <a href="#products" className="hover:text-[#111318] dark:hover:text-[#F3F4F6] transition-colors">
              Products
            </a>
            <a href="#calculator" className="hover:text-[#111318] dark:hover:text-[#F3F4F6] transition-colors">
              Calculator
            </a>
            <a href="#case-studies" className="hover:text-[#111318] dark:hover:text-[#F3F4F6] transition-colors">
              Case Studies
            </a>
            <a href="#insights" className="hover:text-[#111318] dark:hover:text-[#F3F4F6] transition-colors">
              Insights
            </a>
            <a href="#internships" className="hover:text-[#111318] dark:hover:text-[#F3F4F6] transition-colors">
              Internships
            </a>
            <button
              type="button"
              onClick={onOpenBrochure}
              className="hover:text-[#111318] dark:hover:text-[#A3FF12] transition-colors cursor-pointer"
            >
              Brochure
            </button>
            <a href="#contact" className="hover:text-[#111318] dark:hover:text-[#F3F4F6] transition-colors">
              Contact
            </a>
          </nav>
        </div>

        <div className="pt-6 border-t border-[#DCDFE6] dark:border-[#222630] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#525866] dark:text-[#9CA3AF]">
          <div className="flex flex-wrap items-center gap-2">
            <span>© {new Date().getFullYear()} NexonTech Solutions · Coimbatore, Tamil Nadu, India</span>
            <span aria-hidden="true">·</span>
            <a
              href="mailto:nexontech.solution@gmail.com"
              className="hover:text-[#111318] dark:hover:text-[#F3F4F6] transition-colors"
            >
              nexontech.solution@gmail.com
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://wa.me/919962783386"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono tabular-nums hover:text-[#111318] dark:hover:text-[#F3F4F6] transition-colors"
            >
              WhatsApp: +91 99627 83386
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.linkedin.com/in/ponnarasu-periyasamy-4b3b7145/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111318] dark:hover:text-[#F3F4F6] transition-colors"
            >
              LinkedIn
            </a>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] text-[#111318] dark:text-[#E5E7EB] hover:bg-[#ECEEF2] dark:hover:bg-[#191C23] transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap shrink-0"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                Switch to Light Mode
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                Switch to Dark Mode
              </>
            )}
          </button>
        </div>
      </Reveal>
    </footer>
  );
}
