import React, { memo, useCallback } from 'react';
import { 
  ArrowUp, 
  MapPin, 
  Clock, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { COMPANY_INFO } from '../data/evonextData';

interface FooterProps {
  onRequestQuote?: () => void;
}

const SERVICES_LIST = [
  'Câmeras de Segurança (CFTV)',
  'Ambiente Wi-Fi',
  'Controle de Acesso',
  'Interfones',
  'Rede Estruturada',
  'Infraestrutura',
  'Instalações Elétricas',
];

const REGIONS_LIST = [
  'São Paulo',
  'Santos',
  'São Vicente',
  'Praia Grande',
];

export const Footer: React.FC<FooterProps> = memo(() => {
  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80 pt-16 pb-12 relative overflow-hidden font-sans">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-64 ambient-glow-blue pointer-events-none opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-slate-800/80">
          
          {/* Coluna 1: Sobre a EvoNext (Span 5) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-white">
                  EVONEXT
                </span>
                <span className="p-1 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <ShieldCheck className="w-4 h-4" />
                </span>
              </div>
              <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                Segurança Eletrônica & Infraestrutura
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              Empresa especialista em instalação, manutenção e infraestrutura técnica de segurança eletrônica, redes e conectividade para empresas, condomínios e residências.
            </p>

            <div className="pt-1">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Atendimento Técnico Especializado
              </span>
            </div>
          </div>

          {/* Coluna 2: Serviços (Span 4) */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider">
              Serviços
            </h3>

            <ul className="space-y-2 text-xs text-slate-400">
              {SERVICES_LIST.map((service) => (
                <li key={service}>
                  <a
                    href="#servicos"
                    onClick={(e) => handleNavClick(e, '#servicos')}
                    className="flex items-center gap-2 hover:text-blue-400 hover:translate-x-1 transition-all"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    <span>{service}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Atendimento (Span 3) */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider">
              Atendimento
            </h3>

            {/* Horário (Formatado simples e alinhado) */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-400 block uppercase tracking-wider">
                Horário
              </span>
              <div className="flex items-center gap-1.5 text-xs text-slate-300">
                <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>Das 08h às 22h</span>
              </div>
            </div>

            {/* Regiões */}
            <div className="space-y-2 pt-1">
              <span className="text-[11px] font-bold text-slate-400 block uppercase tracking-wider">
                Regiões
              </span>
              <ul className="space-y-1.5 text-xs text-slate-400">
                {REGIONS_LIST.map((region) => (
                  <li key={region} className="flex items-center gap-1.5 text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>{region}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* PARTE DE BAIXO: Direitos Autorais & Voltar ao topo */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            © 2026 EVONEXT. Todos os direitos reservados.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all cursor-pointer shadow-sm group"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5 text-blue-400 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';
