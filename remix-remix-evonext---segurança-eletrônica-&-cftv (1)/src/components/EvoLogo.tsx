import React from 'react';

interface EvoLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark' | 'color';
  showSubtitle?: boolean;
  onClick?: () => void;
}

export const EvoLogo: React.FC<EvoLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'color',
  showSubtitle = false,
  onClick
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl'
  };

  return (
    <div 
      className={`inline-flex items-center gap-3 cursor-pointer select-none group ${className}`}
      onClick={onClick}
    >
      {/* SVG EVONEXT Emblem matching the brand mark */}
      <div className={`relative ${iconSizes[size]} transition-transform duration-300 group-hover:scale-105`}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_0_12px_rgba(37,99,235,0.5)]">
          <defs>
            <linearGradient id="evoBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="50%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
            <linearGradient id="evoSilverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
            <linearGradient id="evoGlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#1E4ED8" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Outer Shield / Geometric V frame */}
          <path 
            d="M 12 18 L 88 18 L 50 88 Z" 
            fill="url(#evoBlueGrad)"
          />
          {/* Inner Geometric Cutout for EN */}
          <path 
            d="M 28 28 L 72 28 L 50 68 Z" 
            fill="#0F172A"
          />
          {/* Diagonal Stylized N in Silver */}
          <path 
            d="M 46 28 L 72 28 L 62 48 L 78 48 L 50 88 L 50 64 L 62 44 L 46 44 Z" 
            fill="url(#evoSilverGrad)"
          />
          {/* Bright Accent Cyan Highlight */}
          <path 
            d="M 12 18 L 30 18 L 50 56 L 38 56 Z" 
            fill="url(#evoGlow)"
          />
        </svg>
      </div>

      {/* EVONEXT Text Brand */}
      <div className="flex flex-col leading-none">
        <div className={`font-black tracking-tight ${textSizes[size]} flex items-center`}>
          <span className={variant === 'light' ? 'text-slate-900' : 'text-white'}>Evo</span>
          <span className="text-blue-500 bg-gradient-to-r from-blue-400 to-sky-400 bg-clip-text text-transparent">Next</span>
        </div>
        {showSubtitle && (
          <div className="flex items-center gap-1 mt-1">
            <span className="h-[1px] w-3 bg-blue-500/50"></span>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-400">
              SEGURANÇA & INFRAESTRUTURA
            </span>
            <span className="h-[1px] w-3 bg-blue-500/50"></span>
          </div>
        )}
      </div>
    </div>
  );
};
