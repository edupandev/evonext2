import React, { useState, useCallback, memo } from 'react';
import { Menu, X, ChevronRight, Mail, MapPin } from 'lucide-react';
import { EvoLogo } from './EvoLogo';
import { COMPANY_INFO } from '../data/evonextData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  onRequestQuote: () => void;
}

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Sobre Nós', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

export const Header: React.FC<HeaderProps> = memo(({ onRequestQuote }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleLogoClick = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-slate-950/95 border-b border-slate-800 py-3 shadow-lg font-sans">
      {/* Top Corporate Status Bar */}
      <div className="hidden lg:block bg-slate-900/80 border-b border-slate-800/60 -mt-3 mb-3 py-1.5 text-xs text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-blue-400" />
            <span>São Paulo, Santos, São Vicente e Praia Grande</span>
          </div>

          <div className="flex items-center gap-6">
            <a 
              href={`mailto:${COMPANY_INFO.email}`} 
              className="text-slate-300 hover:text-blue-400 transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-blue-400" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <a 
              href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20servi%C3%A7os%20da%20EVONEXT.`} 
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 hover:text-emerald-400 transition-colors flex items-center gap-1.5"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo */}
          <EvoLogo 
            size="md" 
            showSubtitle={true} 
            onClick={handleLogoClick} 
          />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 px-4 py-1.5 rounded-xl border border-slate-800">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-blue-600/20 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20EVONEXT.`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl border border-emerald-500/30 bg-emerald-950/40 hover:bg-emerald-900/50 text-emerald-300 hover:text-white text-xs font-bold transition-colors flex items-center gap-2"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={onRequestQuote}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/25 transition-colors flex items-center gap-1.5 group cursor-pointer"
            >
              <span>Solicitar Orçamento</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Toggle Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onRequestQuote}
              className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-bold text-xs"
            >
              Orçamento
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200"
              aria-label="Alternar Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-slate-950 border-b border-slate-800 p-6 shadow-2xl">
          <nav className="flex flex-col gap-2 font-sans text-xs">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-4 py-3 rounded-xl text-sm font-semibold text-slate-200 hover:bg-blue-600/20 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            
            <div className="pt-4 mt-2 border-t border-slate-800 flex flex-col gap-3">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20EVONEXT.`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 rounded-xl border border-emerald-500/30 bg-emerald-950/40 text-emerald-300 font-bold text-sm flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                WhatsApp: {COMPANY_INFO.phone}
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestQuote();
                }}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer"
              >
                Solicitar Orçamento
              </button>
            </div>
          </nav>
        </div>
      )}

    </header>
  );
});

Header.displayName = 'Header';
