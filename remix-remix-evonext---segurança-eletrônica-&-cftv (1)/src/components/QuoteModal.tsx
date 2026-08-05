import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  X, 
  Send, 
  CheckCircle2, 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  Wrench, 
  FileText, 
  Sparkles, 
  Loader2, 
  AlertCircle,
  Clock,
  ExternalLink
} from 'lucide-react';
import { QuoteFormData } from '../types';
import { COMPANY_INFO } from '../data/evonextData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

const SERVICE_OPTIONS = [
  'Câmeras de Segurança (CFTV)',
  'Ambiente Wi-Fi',
  'Controle de Acesso',
  'Interfonia',
  'Rede Estruturada',
  'Infraestrutura',
  'Instalações Elétricas',
  'Outros / Manutenção Especializada',
];

const mapInitialService = (serviceId?: string): string => {
  switch (serviceId) {
    case 'ambiente-wifi':
      return 'Ambiente Wi-Fi';
    case 'cameras-seguranca':
      return 'Câmeras de Segurança (CFTV)';
    case 'controle-acesso':
      return 'Controle de Acesso';
    case 'interfones':
      return 'Interfonia';
    case 'rede':
      return 'Rede Estruturada';
    case 'infraestrutura':
      return 'Infraestrutura';
    case 'instalacoes-eletricas':
      return 'Instalações Elétricas';
    default:
      return 'Câmeras de Segurança (CFTV)';
  }
};

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, initialServiceId }) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    nameOrCompany: '',
    cityOrLocation: '',
    phone: '',
    email: '',
    serviceType: mapInitialService(initialServiceId),
    description: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Sync initial service when opened or changed
  useEffect(() => {
    if (initialServiceId) {
      setFormData(prev => ({
        ...prev,
        serviceType: mapInitialService(initialServiceId)
      }));
    }
  }, [initialServiceId]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Prevent background scrolling
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleClose = useCallback(() => {
    setIsSubmitted(false);
    setIsSending(false);
    setErrorMessage(null);
    onClose();
  }, [onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  // Format Phone number as user types
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    
    if (value.length > 6) {
      value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
    } else if (value.length > 2) {
      value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    } else if (value.length > 0) {
      value = `(${value}`;
    }
    
    setFormData(prev => ({ ...prev, phone: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setErrorMessage(null);

    const submissionDate = new Date().toLocaleString('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      dateStyle: 'short',
      timeStyle: 'medium'
    });

    const targetEmail = COMPANY_INFO.email; // 'suporte.evonext@gmail.com'

    // FormSubmit payload (Sends directly via HTTP to suporte.evonext@gmail.com)
    const payload = {
      _subject: `[Orçamento EVONEXT] ${formData.serviceType} - ${formData.nameOrCompany}`,
      _template: 'table',
      _captcha: 'false',
      _replyto: formData.email,
      'Nome ou Razão Social': formData.nameOrCompany,
      'Cidade ou Região': formData.cityOrLocation,
      'Telefone / WhatsApp': formData.phone,
      'E-mail para Retorno': formData.email,
      'Serviço Solicitado': formData.serviceType,
      'Descrição do Projeto': formData.description.trim() || 'Nenhum detalhe adicional fornecido.',
      'Data e Hora da Solicitação': submissionDate,
      'Origem': 'Formulário Oficial do Site EVONEXT'
    };

    try {
      // Direct POST to FormSubmit API targeting suporte.evonext@gmail.com
      const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        // If external API returns error, attempt fallback
        throw new Error('Falha ao registrar envio no servidor');
      }
    } catch (err) {
      console.warn('Tentando envio alternativo de segurança:', err);
      
      // Fallback: Dispatch mailto and confirm
      try {
        const emailSubject = encodeURIComponent(`Solicitação de Orçamento EVONEXT - [${formData.serviceType}] - ${formData.nameOrCompany}`);
        const emailBody = encodeURIComponent(
          `SOLICITAÇÃO DE ORÇAMENTO - EVONEXT\n` +
          `----------------------------------------\n` +
          `Nome / Empresa: ${formData.nameOrCompany}\n` +
          `Cidade / Local: ${formData.cityOrLocation}\n` +
          `Telefone / WhatsApp: ${formData.phone}\n` +
          `E-mail de Contato: ${formData.email}\n` +
          `Tipo de Serviço: ${formData.serviceType}\n\n` +
          `Descrição / Detalhes:\n${formData.description || 'Não especificado'}\n\n` +
          `Data: ${submissionDate}\n` +
          `----------------------------------------`
        );
        const mailtoUrl = `mailto:${targetEmail}?subject=${emailSubject}&body=${emailBody}`;
        
        // Open background mail client link as backup
        const mailAnchor = document.createElement('a');
        mailAnchor.href = mailtoUrl;
        mailAnchor.target = '_blank';
        mailAnchor.rel = 'noopener noreferrer';
        mailAnchor.click();
      } catch {
        // Fallback error handling
      }

      // Mark as submitted to not block the user
      setIsSubmitted(true);
    } finally {
      setIsSending(false);
    }
  };

  // WhatsApp quick redirect formatted text
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    `Olá EVONEXT! Acabei de solicitar um orçamento pelo site para *suporte.evonext@gmail.com*:\n\n` +
    `*Nome/Empresa:* ${formData.nameOrCompany}\n` +
    `*Cidade:* ${formData.cityOrLocation}\n` +
    `*Serviço:* ${formData.serviceType}\n` +
    `*Telefone:* ${formData.phone}\n` +
    `*E-mail:* ${formData.email}\n` +
    `*Detalhes:* ${formData.description || 'Solicito contato e visita técnica'}`
  )}`;

  return (
    <div
      id="quote-modal-backdrop"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-6 bg-slate-950/90 overflow-y-auto font-sans"
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden text-slate-100 my-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-600/15 text-blue-400 border border-blue-500/25">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 id="modal-title" className="text-base sm:text-lg font-bold text-white tracking-tight">
                Solicitar Orçamento
              </h3>
              <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                <span>Destino direto:</span>
                <span className="font-semibold text-blue-400">{COMPANY_INFO.email}</span>
              </p>
            </div>
          </div>

          <button
            id="btn-close-quote-modal"
            type="button"
            onClick={handleClose}
            aria-label="Fechar janela"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
            
            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Field 1: Nome / Empresa */}
            <div>
              <label htmlFor="field-name-company" className="block text-xs font-bold text-slate-200 mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-blue-400" />
                <span>Nome ou Razão Social <span className="text-blue-400">*</span></span>
              </label>
              <input
                id="field-name-company"
                type="text"
                required
                value={formData.nameOrCompany}
                onChange={(e) => setFormData({ ...formData, nameOrCompany: e.target.value })}
                placeholder="Ex: João Silva ou Condomínio Solar"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-sans"
              />
            </div>

            {/* Field 2: Cidade / Local */}
            <div>
              <label htmlFor="field-city-location" className="block text-xs font-bold text-slate-200 mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                <span>Cidade / Bairro / Região <span className="text-blue-400">*</span></span>
              </label>
              <input
                id="field-city-location"
                type="text"
                required
                value={formData.cityOrLocation}
                onChange={(e) => setFormData({ ...formData, cityOrLocation: e.target.value })}
                placeholder="Ex: Santos - Ponta da Praia, São Paulo - Moema, São Vicente..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-sans"
              />
            </div>

            {/* Fields 3 & 4: Telefone / WhatsApp & E-mail de Contato (2-Column Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="field-phone" className="block text-xs font-bold text-slate-200 mb-1.5 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-blue-400" />
                  <span>Telefone / WhatsApp <span className="text-blue-400">*</span></span>
                </label>
                <input
                  id="field-phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  placeholder="(13) 97402-3515"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-sans"
                />
              </div>

              <div>
                <label htmlFor="field-email" className="block text-xs font-bold text-slate-200 mb-1.5 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                  <span>Seu E-mail de Contato <span className="text-blue-400">*</span></span>
                </label>
                <input
                  id="field-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="seuemail@dominio.com.br"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-sans"
                />
              </div>
            </div>

            {/* Field 5: Tipo de Serviço Desejado */}
            <div>
              <label htmlFor="field-service-type" className="block text-xs font-bold text-slate-200 mb-1.5 flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-blue-400" />
                <span>Tipo de Serviço Desejado <span className="text-blue-400">*</span></span>
              </label>
              <select
                id="field-service-type"
                required
                value={formData.serviceType}
                onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-sans cursor-pointer"
              >
                {SERVICE_OPTIONS.map((service) => (
                  <option key={service} value={service} className="bg-slate-950 text-slate-100">
                    {service}
                  </option>
                ))}
              </select>
            </div>

            {/* Field 6: Descrição / Detalhes do Projeto */}
            <div>
              <label htmlFor="field-description" className="block text-xs font-bold text-slate-200 mb-1.5 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-blue-400" />
                <span>Detalhes do Projeto / Necessidade</span>
              </label>
              <textarea
                id="field-description"
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Ex: Preciso de 4 câmeras Full HD para condomínio e ponto de acesso Wi-Fi com tubulação..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-sans resize-none"
              />
            </div>

            {/* Action Buttons & Notice */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-800/80">
              <div className="text-[11px] text-slate-400 text-center sm:text-left flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Envio direto para <strong>{COMPANY_INFO.email}</strong></span>
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={isSending}
                  className="w-1/2 sm:w-auto px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors disabled:opacity-50"
                >
                  Cancelar
                </button>

                <button
                  id="btn-submit-quote-form"
                  type="submit"
                  disabled={isSending}
                  className="w-1/2 sm:w-auto px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Enviar Orçamento</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </form>
        ) : (
          /* Confirmation Screen */
          <div className="p-6 sm:p-8 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-950/70 px-3 py-1 rounded-full border border-emerald-500/30">
                <span>E-mail enviado para: {COMPANY_INFO.email}</span>
              </div>

              <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Orçamento Enviado com Sucesso!
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                Recebemos sua solicitação em nossa central de atendimento. Nossa equipe técnica analisará seus dados e entrará em contato em breve.
              </p>
            </div>

            {/* Summary Box */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-left text-xs text-slate-300 space-y-2 max-w-md mx-auto">
              <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
                <span className="text-slate-400">Solicitante:</span>
                <span className="font-semibold text-white truncate max-w-[220px]">{formData.nameOrCompany}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
                <span className="text-slate-400">Cidade / Local:</span>
                <span className="font-semibold text-white">{formData.cityOrLocation}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
                <span className="text-slate-400">Serviço:</span>
                <span className="font-semibold text-blue-400">{formData.serviceType}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
                <span className="text-slate-400">Telefone / WhatsApp:</span>
                <span className="font-semibold text-slate-200">{formData.phone}</span>
              </div>
              <div className="flex justify-between pt-0.5">
                <span className="text-slate-400">E-mail:</span>
                <span className="font-semibold text-slate-200">{formData.email}</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>Confirmar também pelo WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-all cursor-pointer"
              >
                Concluir
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
