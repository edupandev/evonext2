import React, { memo } from 'react';
import { Camera } from 'lucide-react';
import { REAL_INSTALLATIONS_PORTFOLIO } from '../data/evonextData';

interface PortfolioSectionProps {
  onRequestQuote?: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = memo(() => {
  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-slate-950 relative border-t border-slate-800/80 font-sans">
      
      {/* Ambient background glow (Zero blur lag) */}
      <div className="absolute top-1/4 right-0 w-full max-w-2xl h-[400px] ambient-glow-cyan pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 bg-blue-950/60 px-3.5 py-1.5 rounded-full border border-blue-500/30">
            <Camera className="w-3.5 h-3.5 text-blue-400" />
            <span>Casos Reais</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Fotos de Instalações <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400">em Campo</span>
          </h2>

          <p className="text-base text-slate-300 leading-relaxed">
            Exemplos reais de câmeras instaladas pela EVONEXT com acabamento profissional e tubulação vedada.
          </p>
        </div>

        {/* Portfolio Exhibition Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REAL_INSTALLATIONS_PORTFOLIO.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-slate-900/90 border border-slate-800 overflow-hidden shadow-xl flex flex-col hover:border-slate-700/80 transition-colors"
            >
              
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-950">
                <img
                  src={item.image}
                  alt={item.category}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                
                <div className="absolute top-2.5 left-2.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950/90 px-2 py-0.5 rounded border border-emerald-500/40 shadow-sm flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    REAL
                  </span>
                </div>
              </div>

              {/* Card Information below image */}
              <div className="p-4 bg-slate-900/95 border-t border-slate-800 space-y-1">
                <h3 className="text-sm font-bold text-white tracking-tight">
                  {item.category}
                </h3>
                <p className="text-xs text-slate-400 font-medium">
                  {item.type}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>

    </section>
  );
});

PortfolioSection.displayName = 'PortfolioSection';
