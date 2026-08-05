import React, { memo } from 'react';
import { ArrowRight, ShieldCheck, Camera, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, REAL_INSTALLATIONS_PORTFOLIO } from '../data/evonextData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroProps {
  onRequestQuote: () => void;
}

export const Hero: React.FC<HeroProps> = memo(({ onRequestQuote }) => {
  return (
    <section id="inicio" className="relative pt-36 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-slate-950 text-white font-sans">
      
      {/* High-Performance Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[500px] ambient-glow-blue pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Direct and Objective Headline */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 bg-blue-950/60 px-3.5 py-1.5 rounded-full border border-blue-500/30">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <span>Segurança Eletrônica & Infraestrutura</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
              Instalação e reparo de <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400">câmeras de segurança</span> com agilidade
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Projetos de CFTV, Wi-Fi, redes e controle de acesso com acabamento técnico impecável, atendimento rápido e garantia para empresas, condomínios e residências.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-300 pt-1">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>São Paulo & Baixada Santista</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Garantia técnica comprovada</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Visita e orçamento ágil</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onRequestQuote}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-600/25 transition-colors flex items-center justify-center gap-2.5 group cursor-pointer"
              >
                <span>Solicitar Orçamento</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20EVONEXT%20e%20gostaria%20de%20um%20or%C3%A7amento.`}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl border border-emerald-500/30 bg-emerald-950/40 hover:bg-emerald-900/50 text-emerald-300 hover:text-white font-bold text-sm transition-colors flex items-center justify-center gap-2.5"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Column: Real Installation Photo Frame */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-slate-800 bg-slate-900/90 p-2.5 shadow-2xl space-y-3">
              
              <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-slate-800 bg-slate-950 group">
                <img 
                  src={REAL_INSTALLATIONS_PORTFOLIO[1].image} 
                  alt="Instalação Real de Câmera de Segurança EVONEXT" 
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300 bg-emerald-950/90 px-2.5 py-1 rounded-md border border-emerald-500/40 shadow-lg flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    INSTALAÇÃO REAL EM CAMPO
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <Camera className="w-3.5 h-3.5 text-blue-400" />
                      {REAL_INSTALLATIONS_PORTFOLIO[1].title}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Fixação perimétrica profissional com tubulação normatizada e vedação total.
                  </p>
                </div>
              </div>

              {/* Thumbnails to explore */}
              <div className="grid grid-cols-4 gap-2 pt-0.5">
                {REAL_INSTALLATIONS_PORTFOLIO.map((item) => (
                  <a
                    key={item.id}
                    href="#portfolio"
                    className="relative aspect-square rounded-lg overflow-hidden border border-slate-800 hover:border-blue-500 transition-colors group"
                    title={item.title}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-transparent transition-colors" />
                  </a>
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';
