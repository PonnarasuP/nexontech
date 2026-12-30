/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { isNewYearSeasonActive, NewYearBanner } from './components/NewYearBanner';
import { SnowfallOverlay } from './components/SnowfallOverlay';
import { Hero } from './components/Hero';
import { Capabilities } from './components/Capabilities';
import { HilPipelineDiagram } from './components/HilPipelineDiagram';
import { ProductsSection } from './components/ProductsSection';
import { SavingsCalculator } from './components/SavingsCalculator';
import { CaseStudies } from './components/CaseStudies';
import { Testimonials } from './components/Testimonials';
import { FounderProfile } from './components/FounderProfile';
import { InternshipSection } from './components/InternshipSection';
import { BlogSection } from './components/BlogSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { EnquiryPopup } from './components/EnquiryPopup';
import { ChatbotWidget } from './components/ChatbotWidget';
import { BrochureModal } from './components/BrochureModal';
import { trackEvent } from './utils/analytics';
import type { BlogArticle, CaseStudy, ProductSample } from './data/content';

type Theme = 'dark' | 'light';
const POPUP_DISMISSED_KEY = 'nexontech-enquiry-dismissed';

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('nexontech-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [selectedProduct, setSelectedProduct] = useState<ProductSample | null>(null);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [showNewYear, setShowNewYear] = useState<boolean>(() => isNewYearSeasonActive());
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [contactPrefill, setContactPrefill] = useState<{
    sector: string;
    context: string;
    focus?: string;
    isProduct?: boolean;
    customMessage?: string;
  } | null>(null);

  const anyOtherOverlayRef = useRef(false);
  anyOtherOverlayRef.current = Boolean(
    selectedProduct || selectedCase || selectedArticle || brochureOpen || chatOpen
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('nexontech-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Display floating enquiry popup after 10 seconds once per session
  useEffect(() => {
    try {
      if (sessionStorage.getItem(POPUP_DISMISSED_KEY) === '1') return;
    } catch {
      // Ignore storage errors
    }

    let retryTimer: number | undefined;

    const tryShow = () => {
      if (anyOtherOverlayRef.current) {
        retryTimer = window.setTimeout(tryShow, 2500);
        return;
      }
      setEnquiryOpen(true);
    };

    const initialTimer = window.setTimeout(tryShow, 10000);

    return () => {
      window.clearTimeout(initialTimer);
      if (retryTimer !== undefined) window.clearTimeout(retryTimer);
    };
  }, []);

  // Close active modal/popup/chat on Escape key and lock background scrolling for modals
  useEffect(() => {
    const isModalOpen = Boolean(
      selectedProduct || selectedCase || selectedArticle || brochureOpen || enquiryOpen
    );
    if (!isModalOpen && !chatOpen) return;

    const prevOverflow = document.body.style.overflow;
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
        setSelectedCase(null);
        setSelectedArticle(null);
        setBrochureOpen(false);
        if (enquiryOpen) {
          setEnquiryOpen(false);
          try {
            sessionStorage.setItem(POPUP_DISMISSED_KEY, '1');
          } catch {
            // Ignore storage errors
          }
        }
        setChatOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      if (isModalOpen) {
        document.body.style.overflow = prevOverflow;
      }
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProduct, selectedCase, selectedArticle, brochureOpen, enquiryOpen, chatOpen]);

  const handleCloseEnquiry = useCallback(() => {
    setEnquiryOpen(false);
    try {
      sessionStorage.setItem(POPUP_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleOpenEnquiry = useCallback(() => {
    setChatOpen(false);
    setBrochureOpen(false);
    setEnquiryOpen(true);
  }, []);

  const handleOpenBrochure = useCallback(() => {
    setChatOpen(false);
    setEnquiryOpen(false);
    setBrochureOpen(true);
    trackEvent('brochure_opened');
  }, []);

  const handleCloseBrochure = useCallback(() => {
    setBrochureOpen(false);
  }, []);

  const handleRequestSimilar = useCallback((sector: string, title: string) => {
    setContactPrefill({ sector, context: title });
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }, []);

  const handleRequestProductDemo = useCallback((product: ProductSample) => {
    setContactPrefill({
      sector: product.contactSector,
      focus: product.contactFocus,
      context: product.name,
      isProduct: true,
    });
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }, []);

  const handleRequestCalculatedDemo = useCallback(
    (payload: { sector: string; focus: string; context: string; summary: string }) => {
      setContactPrefill({
        sector: payload.sector,
        focus: payload.focus,
        context: payload.context,
        customMessage: payload.summary,
      });
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    },
    []
  );

  const handleClearPrefill = useCallback(() => {
    setContactPrefill(null);
  }, []);

  const handleDismissNewYear = useCallback(() => {
    setShowNewYear(false);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#111318] dark:bg-[#0E0F12] dark:text-[#F3F4F6] transition-colors duration-200">
      <SnowfallOverlay active={showNewYear} theme={theme} />
      <NewYearBanner visible={showNewYear} onDismiss={handleDismissNewYear} />
      <Navbar />
      <main>
        <Hero
          theme={theme}
          onThemeChange={setTheme}
          onOpenBrochure={handleOpenBrochure}
        />
        <Capabilities />
        <HilPipelineDiagram />
        <ProductsSection
          selectedProduct={selectedProduct}
          onSelectProduct={setSelectedProduct}
          onRequestDemo={handleRequestProductDemo}
          onOpenBrochure={handleOpenBrochure}
        />
        <SavingsCalculator onRequestDemoWithSummary={handleRequestCalculatedDemo} />
        <CaseStudies
          selectedCase={selectedCase}
          onSelectCase={setSelectedCase}
          onRequestSimilar={handleRequestSimilar}
        />
        <Testimonials />
        <FounderProfile />
        <InternshipSection />
        <BlogSection
          selectedArticle={selectedArticle}
          onSelectArticle={setSelectedArticle}
        />
        <FaqSection />
        <ContactSection
          prefill={contactPrefill}
          onClearPrefill={handleClearPrefill}
        />
      </main>
      <Footer
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenBrochure={handleOpenBrochure}
      />

      <BrochureModal open={brochureOpen} onClose={handleCloseBrochure} />
      <EnquiryPopup open={enquiryOpen} onClose={handleCloseEnquiry} />
      <ChatbotWidget
        open={chatOpen}
        onToggle={setChatOpen}
        onOpenProduct={setSelectedProduct}
        onOpenEnquiry={handleOpenEnquiry}
        onOpenBrochure={handleOpenBrochure}
      />
    </div>
  );
}
