import React, { memo } from 'react';
import { ShieldCheck, Award, Wrench, CheckCircle2 } from 'lucide-react';
import { REAL_INSTALLATIONS_PORTFOLIO } from '../data/evonextData';

const DIFFERENTIATORS = [
  {
    icon: ShieldCheck,
    title: 'Padrão Técnico Rigoroso',
    desc: 'Fixação firme, tubulação normatizada e vedação completa contra chuva e sol.'
  },
  {
    icon: Award,
    title: 'Garantia em Cada Serviço',
    desc: 'Segurança e tranquilidade com acompanhamento e suporte pós-instalação.'
  },
  {
    icon: Wrench,
    title: 'Agilidade e Pontualidade',
    desc: 'Diagnóstico rápido e execução eficiente sem atrasos.'
  },
  {
    icon: CheckCircle2,
    title: 'Técnicos Qualificados',
    desc: 'Equipe especializada em CFTV, redes e infraestrutura corporativa.'
  }
];

export const AboutSection: React.FC = memo(() => {
  return (
    <section id="sobre" className="py-20 lg:py-28 bg-white relative overflow-hidden border-t border-slate-200 font-sans text-slate-900">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Real Photo Frame */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100/90 p-2.5 space-y-2">
              
              <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-slate-200 bg-slate-900">
                <img
                  src={REAL_INSTALLATIONS_PORTFOLIO[0].image}
                  alt={REAL_INSTALLATIONS_PORTFOLIO[0].title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950/90 px-2.5 py-1 rounded-md border border-emerald-500/40 shadow-sm flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    QUALIDADE EM CAMPO
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200 shadow-lg">
                  <span className="text-xs font-bold text-slate-900 block">
                    {REAL_INSTALLATIONS_PORTFOLIO[0].title}
                  </span>
                  <span className="text-[11px] text-slate-600">
                    {REAL_INSTALLATIONS_PORTFOLIO[0].description}
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Direct & Objective Content */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                <span>Sobre a EVONEXT</span>
              </div>
              
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Compromisso com <span className="text-blue-600">Qualidade Técnica</span> e Segurança
              </h2>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed">
              A EVONEXT entrega projetos e manutenções com alto padrão técnico para residências, condomínios e empresas. Nosso foco é fornecer soluções duráveis, organizadas e com suporte transparente.
            </p>

            {/* Differentiators Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {DIFFERENTIATORS.map((diff, idx) => {
                const Icon = diff.icon;
                return (
                  <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 hover:border-blue-300 hover:bg-white hover:shadow-md transition-all space-y-1.5">
                    <div className="flex items-center gap-2 text-blue-600 font-bold text-xs">
                      <Icon className="w-4 h-4 text-blue-600" />
                      <span>{diff.title}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-snug">
                      {diff.desc}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
});

AboutSection.displayName = 'AboutSection';
