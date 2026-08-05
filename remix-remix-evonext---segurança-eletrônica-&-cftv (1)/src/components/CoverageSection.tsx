import React, { memo } from 'react';
import { MapPin } from 'lucide-react';

interface CoverageSectionProps {
  onRequestQuote?: () => void;
}

const CITIES = [
  {
    city: 'São Paulo',
    region: 'Capital',
  },
  {
    city: 'Santos',
    region: 'Baixada Santista',
  },
  {
    city: 'São Vicente',
    region: 'Baixada Santista',
  },
  {
    city: 'Praia Grande',
    region: 'Baixada Santista',
  },
];

export const CoverageSection: React.FC<CoverageSectionProps> = memo(() => {
  return (
    <section id="cobertura" className="py-16 sm:py-20 bg-slate-50 relative overflow-hidden font-sans border-t border-slate-200 text-slate-900">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            <span>Área de Cobertura</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Presença Técnica Regional
          </h2>

          <p className="text-sm text-slate-600 leading-relaxed">
            Atendimento presencial ágil para condomínios, residências e empresas.
          </p>
        </div>

        {/* 4 Cities Clean Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {CITIES.map((item) => (
            <div
              key={item.city}
              className="p-4 rounded-xl bg-white border border-slate-200/90 hover:border-blue-500 hover:shadow-md transition-all flex items-center gap-3.5 shadow-sm group"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
                  {item.city}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {item.region}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
});

CoverageSection.displayName = 'CoverageSection';
