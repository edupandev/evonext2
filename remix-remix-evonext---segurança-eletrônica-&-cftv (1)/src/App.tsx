import React, { useState, useCallback, Suspense, lazy } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { AboutSection } from './components/AboutSection';
import { CoverageSection } from './components/CoverageSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

// Lazy load the quote modal to keep initial bundle ultra-light and DOM clean
const QuoteModal = lazy(() => 
  import('./components/QuoteModal').then(module => ({ default: module.QuoteModal }))
);

export function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState<string | undefined>(undefined);

  // Stable memoized callbacks to prevent global re-render cascading
  const handleOpenQuote = useCallback((serviceId?: string) => {
    setSelectedServiceForQuote(serviceId);
    setIsQuoteOpen(true);
  }, []);

  const handleCloseQuote = useCallback(() => {
    setIsQuoteOpen(false);
    setSelectedServiceForQuote(undefined);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* 1. Header with Optimized RAF Scroll Listener */}
      <Header onRequestQuote={handleOpenQuote} />

      {/* Main Page Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero onRequestQuote={handleOpenQuote} />

        {/* 2. Main Services Section */}
        <ServicesSection onRequestQuoteWithService={handleOpenQuote} />

        {/* 3. Real Installed Portfolio Showcase */}
        <PortfolioSection />

        {/* 4. About the Company & Differentiators */}
        <AboutSection />

        {/* 5. Regional Coverage */}
        <CoverageSection onRequestQuote={handleOpenQuote} />

        {/* 6. Contact & Direct Channels */}
        <ContactSection onRequestQuote={handleOpenQuote} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Persistent WhatsApp Floating Button */}
      <FloatingWhatsApp />

      {/* Lazy & Conditional Quote Modal (Only loaded and mounted when opened) */}
      {isQuoteOpen && (
        <Suspense fallback={null}>
          <QuoteModal
            isOpen={isQuoteOpen}
            onClose={handleCloseQuote}
            initialServiceId={selectedServiceForQuote}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
