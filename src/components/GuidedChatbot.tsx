import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  MessageSquare,
  X,
  RotateCcw,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import {
  SIGNATURE_PLANS,
  SignaturePlan,
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
  buildWhatsAppUrl,
} from '../data/plans';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CriselLogo } from './CriselLogo';

type StepId =
  | 'welcome'
  | 'prices'
  | 'plan_selected'
  | 'requirements'
  | 'process'
  | 'uses'
  | 'advisor';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  plan?: SignaturePlan;
}

interface GuidedChatbotProps {
  whatsappUrl: string;
  onSelectPlanForModal: (plan: SignaturePlan | null) => void;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'msg-welcome',
  sender: 'bot',
  text: '¡Hola! Soy el asistente virtual de CRISEL Solutions. Elige una opción rápida para ayudarte con tu firma electrónica:',
};

export function GuidedChatbot({
  whatsappUrl,
  onSelectPlanForModal,
}: GuidedChatbotProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState<StepId>('welcome');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [chosenPlan, setChosenPlan] = useState<SignaturePlan | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop =
        scrollContainerRef.current.scrollHeight;
    }
  }, [messages, currentStep, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const appendExchange = (
    userText: string,
    botText: string,
    nextStep: StepId,
    plan?: SignaturePlan
  ) => {
    const now = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: `u-${now}`, sender: 'user', text: userText },
      { id: `b-${now + 1}`, sender: 'bot', text: botText, plan },
    ]);
    setCurrentStep(nextStep);
  };

  const handleTopicSelect = (topic: Exclude<StepId, 'plan_selected'>) => {
    switch (topic) {
      case 'welcome':
        setChosenPlan(null);
        appendExchange(
          'Volver al menú principal',
          '¿Sobre qué otro tema te gustaría consultar?',
          'welcome'
        );
        break;

      case 'prices':
        appendExchange(
          'Ver precios y vigencias',
          'Estas son nuestras vigencias disponibles (precios más IVA). Selecciona la que prefieras para continuar:',
          'prices'
        );
        break;

      case 'requirements':
        appendExchange(
          '¿Qué requisitos necesito?',
          'Solo necesitas tener a la mano:\n• Cédula de identidad o pasaporte vigente a color.\n• Correo electrónico activo y bien digitado.\n• Ser mayor de edad.\n\nSi es para representante de empresa, ten también el RUC y nombramiento vigente.',
          'requirements'
        );
        break;

      case 'process':
        appendExchange(
          '¿Cómo funciona la biometría?',
          'El proceso es 100% en línea:\n1. Eliges tu vigencia y envías tus datos básicos.\n2. Validas tu identidad desde tu celular con reconocimiento facial biométrico.\n3. Recibes tu firma electrónica en tu correo el mismo día.',
          'process'
        );
        break;

      case 'uses':
        appendExchange(
          '¿Para qué trámites sirve?',
          'Tu firma electrónica CRISEL es válida en todo el Ecuador para:\n• Facturación electrónica en el SRI.\n• Trámites en Quipux, SENAE y SERCOP.\n• Contratos digitales, PDF y firma urgente.',
          'uses'
        );
        break;

      case 'advisor':
        appendExchange(
          'Hablar con un asesor',
          `Nuestro equipo te atiende directo por WhatsApp al ${WHATSAPP_DISPLAY} o al correo ${CONTACT_EMAIL}.`,
          'advisor'
        );
        break;
    }
  };

  const handlePlanChoice = (plan: SignaturePlan) => {
    setChosenPlan(plan);
    appendExchange(
      `${plan.title} ($${plan.price} + IVA)`,
      `Excelente elección: vigencia de ${plan.title} por $${plan.price} + IVA. ${plan.bottomPitch} ¿Cómo deseas continuar?`,
      'plan_selected',
      plan
    );
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setCurrentStep('welcome');
    setChosenPlan(null);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Guided Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            aria-label="Asistente guiado de CRISEL Solutions"
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }
            }
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-[calc(100vw-2.5rem)] max-w-[380px] rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden flex flex-col max-h-[min(560px,calc(100vh-7rem))]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 bg-[#0F172A] px-4 py-3.5 text-white shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <CriselLogo variant="emblem" className="h-8 w-8 border-white/20" />
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-tight truncate">
                    Asistente CRISEL
                  </p>
                  <p className="text-[11px] text-[#22D3EE] leading-tight truncate">
                    Guía rápida · Firma Electrónica
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reiniciar conversación"
                  aria-label="Reiniciar conversación"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Cerrar asistente"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Conversation History */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto bg-[#F8FAFC] p-4 space-y-3"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                      msg.sender === 'user'
                        ? 'bg-[#2563EB] text-white rounded-br-sm'
                        : 'bg-white border border-slate-200 text-[#0F172A] rounded-bl-sm shadow-2xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Guided Quick Action Buttons Footer */}
            <div className="border-t border-slate-200 bg-white p-3.5 space-y-2 shrink-0">
              {currentStep === 'welcome' && (
                <div className="flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleTopicSelect('prices')}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#2563EB] hover:bg-[#EFF6FF] px-3.5 py-2.5 text-left text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
                  >
                    <span>Ver precios y vigencias</span>
                    <ChevronRight className="h-4 w-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTopicSelect('requirements')}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#2563EB] hover:bg-[#EFF6FF] px-3.5 py-2.5 text-left text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
                  >
                    <span>¿Qué requisitos necesito?</span>
                    <ChevronRight className="h-4 w-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTopicSelect('process')}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#2563EB] hover:bg-[#EFF6FF] px-3.5 py-2.5 text-left text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
                  >
                    <span>¿Cómo funciona la biometría?</span>
                    <ChevronRight className="h-4 w-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                  </button>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleTopicSelect('uses')}
                      className="rounded-xl border border-slate-200 bg-white hover:border-[#0891B2] hover:bg-[#ECFEFF]/50 px-3 py-2 text-center text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
                    >
                      ¿Para qué sirve?
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTopicSelect('advisor')}
                      className="rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100 px-3 py-2 text-center text-xs font-semibold text-[#059669] transition-colors cursor-pointer"
                    >
                      Hablar con asesor
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 'prices' && (
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-1.5">
                    {SIGNATURE_PLANS.map((plan) => (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => handlePlanChoice(plan)}
                        className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                          plan.isPopular
                            ? 'border-[#2563EB] bg-[#EFF6FF] text-[#0F172A] hover:bg-[#DBEAFE]'
                            : 'border-slate-200 bg-[#F8FAFC] text-[#0F172A] hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        <span>{plan.title}</span>
                        <span className="font-mono text-[#2563EB]">${plan.price}</span>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTopicSelect('welcome')}
                    className="w-full text-center text-xs font-medium text-slate-500 hover:text-[#0F172A] py-1 cursor-pointer"
                  >
                    Volver al menú principal
                  </button>
                </div>
              )}

              {currentStep === 'plan_selected' && chosenPlan && (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onSelectPlanForModal(chosenPlan);
                    }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    <span>Llenar solicitud ({chosenPlan.title})</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hola CRISEL Solutions, deseo solicitar mi firma electrónica con vigencia de ${chosenPlan.title} ($${chosenPlan.price} + IVA).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] hover:bg-[#059669] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Pedir directo por WhatsApp</span>
                  </a>
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => handleTopicSelect('prices')}
                      className="text-xs font-medium text-slate-500 hover:text-[#0F172A] cursor-pointer"
                    >
                      Cambiar vigencia
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTopicSelect('welcome')}
                      className="text-xs font-medium text-slate-500 hover:text-[#0F172A] cursor-pointer"
                    >
                      Menú principal
                    </button>
                  </div>
                </div>
              )}

              {(currentStep === 'requirements' ||
                currentStep === 'process' ||
                currentStep === 'uses') && (
                <div className="space-y-1.5">
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleTopicSelect('prices')}
                      className="rounded-xl bg-[#2563EB] hover:bg-blue-700 px-3 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      Ver precios
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#10B981] hover:bg-[#059669] px-3 py-2 text-xs font-semibold text-white transition-colors"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTopicSelect('welcome')}
                    className="w-full text-center text-xs font-medium text-slate-500 hover:text-[#0F172A] py-1 cursor-pointer"
                  >
                    Volver al menú principal
                  </button>
                </div>
              )}

              {currentStep === 'advisor' && (
                <div className="space-y-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] hover:bg-[#059669] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Chatear por WhatsApp ({WHATSAPP_DISPLAY})</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onSelectPlanForModal(null);
                    }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
                  >
                    <span>Llenar formulario rápido</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTopicSelect('welcome')}
                    className="w-full text-center text-xs font-medium text-slate-500 hover:text-[#0F172A] py-0.5 cursor-pointer"
                  >
                    Volver al menú principal
                  </button>
                </div>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Compact Floating Dock: Guided Chatbot Launcher + Direct WhatsApp */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Cerrar asistente virtual' : 'Abrir asistente virtual'}
          className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] hover:bg-slate-800 text-white px-4 py-3 sm:px-5 sm:py-3.5 shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 cursor-pointer"
        >
          {isOpen ? (
            <X className="h-5 w-5 shrink-0" aria-hidden="true" />
          ) : (
            <MessageSquare className="h-5 w-5 text-[#22D3EE] shrink-0" aria-hidden="true" />
          )}
          <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
            {isOpen ? 'Cerrar' : 'Asistente'}
          </span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Asesoría directa por WhatsApp"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#10B981] hover:bg-[#059669] text-white p-3 sm:px-5 sm:py-3.5 shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
            WhatsApp
          </span>
        </a>
      </div>
    </div>
  );
}
