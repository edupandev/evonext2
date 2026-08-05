import React, { memo } from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { COMPANY_INFO } from '../data/evonextData';

export const FloatingWhatsApp: React.FC = memo(() => {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20EVONEXT%20e%20gostaria%20de%20um%20atendimento.`;

  return (
    <aside aria-label="Atendimento via WhatsApp" className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 group">
      <a
        id="btn-floating-whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar pelo WhatsApp (+55 13 97402-3515)"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-white shadow-xl border border-emerald-300/40 hover:scale-105 active:scale-95 transition-transform focus:outline-none"
      >
        {/* Status Dot */}
        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-slate-950" />

        {/* WhatsApp Icon */}
        <WhatsAppIcon className="w-7 h-7 text-white" size={28} />

        {/* Tooltip on hover */}
        <span className="pointer-events-none absolute right-full mr-3.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-white whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity hidden sm:inline-block">
          Conversar pelo WhatsApp
        </span>
      </a>
    </aside>
  );
});

FloatingWhatsApp.displayName = 'FloatingWhatsApp';
