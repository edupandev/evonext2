import React, { useState, memo, useCallback } from 'react';
import { Phone, Mail, MessageSquare, Copy, Check, Zap } from 'lucide-react';
import { COMPANY_INFO } from '../data/evonextData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactSectionProps {
  onRequestQuote: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = memo(({ onRequestQuote }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard.writeText(COMPANY_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  }, []);

  const handleCopyPhone = useCallback(() => {
    navigator.clipboard.writeText(COMPANY_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  }, []);

  return (
    <section id="contato" className="py-20 lg:py-28 bg-slate-950 relative border-t border-slate-800/80 font-sans overflow-hidden">
      
      {/* High-Performance Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[350px] ambient-glow-blue pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 bg-blue-950/60 px-3.5 py-1.5 rounded-full border border-blue-500/30">
            <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
            <span>Canais de Atendimento</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Fale com a EVONEXT
          </h2>

          <p className="text-base text-slate-300 leading-relaxed">
            Entre em contato para tirar dúvidas, solicitar uma visita técnica ou pedir seu orçamento sem compromisso.
          </p>
        </div>

        {/* Contact Info Card */}
        <div className="max-w-4xl mx-auto">
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-8">
            
            {/* Contact Items Grid: 2 clean columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* 1. Atendimento Telefônico */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 transition-colors space-y-3">
                <div className="p-3 rounded-xl bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 w-fit">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    TELEFONE / WHATSAPP
                  </h3>
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <a
                      href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                      className="text-sm sm:text-base font-bold text-white hover:text-emerald-400 transition-colors"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                    <button
                      onClick={handleCopyPhone}
                      className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
                      title="Copiar telefone"
                    >
                      {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* 2. E-mail Corporativo */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500/50 transition-colors space-y-3">
                <div className="p-3 rounded-xl bg-blue-600/10 text-blue-400 border border-blue-500/20 w-fit">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    E-MAIL DIRETO
                  </h3>
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-sm font-bold text-white hover:text-blue-400 transition-colors truncate"
                      title={COMPANY_INFO.email}
                    >
                      {COMPANY_INFO.email}
                    </a>
                    <button
                      onClick={handleCopyEmail}
                      className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors shrink-0 cursor-pointer"
                      title="Copiar e-mail"
                    >
                      {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20EVONEXT%20e%20gostaria%20de%20falar%20com%20um%20especialista.`}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2.5"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>Conversar pelo WhatsApp</span>
              </a>

              <button
                onClick={onRequestQuote}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs border border-blue-500/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-4 h-4 text-blue-200" />
                <span>Solicitar Orçamento</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
});

ContactSection.displayName = 'ContactSection';
