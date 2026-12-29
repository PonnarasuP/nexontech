/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Capabilities } from './components/Capabilities';
import { ProductsSection } from './components/ProductsSection';
import { CaseStudies } from './components/CaseStudies';
import { Testimonials } from './components/Testimonials';
import { FounderProfile } from './components/FounderProfile';
import { BlogSection } from './components/BlogSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { BlogArticle, CaseStudy, ProductSample } from './data/content';

type Theme = 'dark' | 'light';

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
  const [contactPrefill, setContactPrefill] = useState<{
    sector: string;
    context: string;
    focus?: string;
    isProduct?: boolean;
  } | null>(null);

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

  // Close active modal on Escape key and lock background scrolling
  useEffect(() => {
    const isModalOpen = Boolean(selectedProduct || selectedCase || selectedArticle);
    if (!isModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
        setSelectedCase(null);
        setSelectedArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProduct, selectedCase, selectedArticle]);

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

  const handleClearPrefill = useCallback(() => {
    setContactPrefill(null);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#111318] dark:bg-[#0E0F12] dark:text-[#F3F4F6] transition-colors duration-200">
      <Navbar />
      <main>
        <Hero theme={theme} onThemeChange={setTheme} />
        <Capabilities />
        <ProductsSection
          selectedProduct={selectedProduct}
          onSelectProduct={setSelectedProduct}
          onRequestDemo={handleRequestProductDemo}
        />
        <CaseStudies
          selectedCase={selectedCase}
          onSelectCase={setSelectedCase}
          onRequestSimilar={handleRequestSimilar}
        />
        <Testimonials />
        <FounderProfile />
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
      <Footer theme={theme} onToggleTheme={handleToggleTheme} />
    </div>
  );
}
