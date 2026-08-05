import React, { memo } from 'react';
import { 
  Wifi, 
  Camera, 
  KeyRound, 
  PhoneCall, 
  Network, 
  Server, 
  Zap, 
  Wrench,
  CheckCircle2
} from 'lucide-react';
import { SERVICES_DATA } from '../data/evonextData';

interface ServicesSectionProps {
  onRequestQuoteWithService?: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = memo(({ onRequestQuoteWithService }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wifi': return Wifi;
      case 'Camera': return Camera;
      case 'KeyRound': return KeyRound;
      case 'PhoneCall': return PhoneCall;
      case 'Network': return Network;
      case 'Server': return Server;
      case 'Zap': return Zap;
      case 'Wrench': return Wrench;
      default: return Camera;
    }
  };

  return (
    <section id="servicos" className="py-20 lg:py-28 bg-white relative border-t border-slate-200 font-sans text-slate-900">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200 shadow-sm">
            <Wrench className="w-3.5 h-3.5 text-blue-600" />
            <span>Nossos Serviços Especializados</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Soluções Completas em <span className="text-blue-600">Segurança & TI</span>
          </h2>

          <p className="text-base text-slate-600 leading-relaxed">
            Instalação e manutenção técnica com garantia para condomínios, residências e empresas.
          </p>
        </div>

        {/* Main Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES_DATA.map((srv) => {
            const IconComponent = getIcon(srv.iconName);

            return (
              <div
                key={srv.id}
                onClick={() => onRequestQuoteWithService?.(srv.id)}
                className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/90 hover:bg-white hover:border-blue-500 hover:shadow-xl transition-all duration-200 flex flex-col justify-between group shadow-sm cursor-pointer"
              >
                <div className="space-y-4">
                  
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-blue-100/60 border border-blue-200/60 text-blue-600 flex items-center justify-center group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Title & Short Description */}
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {srv.shortDesc}
                    </p>
                  </div>

                  {/* Highlights Checklist */}
                  <ul className="space-y-2 pt-3 border-t border-slate-200/80">
                    {srv.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>

                </div>

              </div>
            );
          })}
        </div>

      </div>

    </section>
  );
});

ServicesSection.displayName = 'ServicesSection';
