import { useEffect, useState, FormEvent } from 'react';
import { X, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import {
  SignaturePlan,
  SIGNATURE_PLANS,
  buildWhatsAppUrl,
} from '../data/plans';
import { WhatsAppIcon } from './WhatsAppIcon';

interface RequestModalProps {
  isOpen: boolean;
  initialPlan: SignaturePlan | null;
  onClose: () => void;
}

export function RequestModal({ isOpen, initialPlan, onClose }: RequestModalProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    initialPlan?.id ?? 'plan-2'
  );
  const [fullName, setFullName] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Quito');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialPlan) {
      setSelectedPlanId(initialPlan.id);
    }
    setSubmitted(false);
    setError('');
  }, [initialPlan, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activePlan =
    SIGNATURE_PLANS.find((p) => p.id === selectedPlanId) ??
    SIGNATURE_PLANS.find((p) => p.id === 'plan-2') ??
    SIGNATURE_PLANS[0];

  const directWhatsAppText = `Hola CRISEL Solutions, deseo solicitar mi firma electrónica con vigencia de ${activePlan.title} ($${activePlan.price} + IVA).`;

  const personalizedWhatsAppText = `Hola CRISEL Solutions, deseo solicitar mi firma electrónica:\n• Vigencia: ${activePlan.title} ($${activePlan.price} + IVA)\n• Nombre: ${fullName.trim()}\n• Cédula/RUC: ${idNumber.trim()}\n• Correo: ${email.trim()}\n• Ciudad: ${city.trim()}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanId = idNumber.trim();
    const cleanEmail = email.trim();

    if (cleanName.length < 3) {
      setError('Por favor ingresa tu nombre completo o razón social.');
      return;
    }
    if (!/^\d{10}(\d{3})?$/.test(cleanId)) {
      setError('Ingresa un número válido de cédula (10 dígitos) o RUC (13 dígitos).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Por favor ingresa un correo electrónico válido para recibir tu firma.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 bg-[#F8FAFC]">
          <div>
            <h3
              id="request-modal-title"
              className="text-lg font-bold text-[#0F172A]"
            >
              Solicitar Firma Electrónica
            </h3>
            <p className="text-sm text-slate-600 mt-0.5">
              Emisión 100% en línea con validación biométrica facial.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200/70 hover:text-[#0F172A] transition-colors cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-4 space-y-5">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-[#059669] border border-emerald-200">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-[#0F172A]">
                  ¡Datos listos para emitir tu firma!
                </h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Tu solicitud de firma electrónica por{' '}
                  <strong className="text-[#0F172A]">
                    {activePlan.title} (${activePlan.price} + IVA)
                  </strong>{' '}
                  está preparada. Haz clic abajo para enviarla por WhatsApp y recibir el enlace biométrico.
                </p>
              </div>

              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 text-left text-xs text-slate-600 space-y-1">
                <p>
                  <span className="font-semibold text-[#0F172A]">Titular:</span> {fullName}
                </p>
                <p>
                  <span className="font-semibold text-[#0F172A]">Cédula / RUC:</span>{' '}
                  <span className="font-mono tabular-nums">{idNumber}</span>
                </p>
                <p>
                  <span className="font-semibold text-[#0F172A]">Correo de entrega:</span> {email}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={buildWhatsAppUrl(personalizedWhatsAppText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] hover:bg-[#059669] px-5 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Enviar solicitud por WhatsApp ahora</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-medium text-slate-500 hover:text-[#0F172A] py-1 cursor-pointer"
                >
                  Editar mis datos
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Selected Plan Summary & Quick Duration Switcher */}
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-500">
                    Vigencia seleccionada
                  </span>
                  <span className="font-mono text-base font-bold text-[#2563EB] tabular-nums">
                    ${activePlan.price} <span className="text-xs font-sans font-medium text-slate-500">+ IVA</span>
                  </span>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  {SIGNATURE_PLANS.map((planOption) => (
                    <button
                      key={planOption.id}
                      type="button"
                      onClick={() => setSelectedPlanId(planOption.id)}
                      className={`py-1.5 px-1 text-xs font-medium rounded-md border transition-colors cursor-pointer tabular-nums whitespace-nowrap ${
                        planOption.id === activePlan.id
                          ? 'bg-[#0F172A] border-[#0F172A] text-white'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {planOption.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="modal-fullname"
                    className="block text-xs font-medium text-[#0F172A] mb-1"
                  >
                    Nombre completo (o Razón Social)
                  </label>
                  <input
                    id="modal-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej. María Fernanda Torres"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-idnumber"
                    className="block text-xs font-medium text-[#0F172A] mb-1"
                  >
                    Cédula o RUC
                  </label>
                  <input
                    id="modal-idnumber"
                    type="text"
                    inputMode="numeric"
                    required
                    maxLength={13}
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value.replace(/\D/g, ''))}
                    placeholder="1712345678"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-city"
                    className="block text-xs font-medium text-[#0F172A] mb-1"
                  >
                    Ciudad
                  </label>
                  <input
                    id="modal-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Quito / Guayaquil / Cuenca"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="modal-email"
                    className="block text-xs font-medium text-[#0F172A] mb-1"
                  >
                    Correo electrónico (donde recibirás tu firma)
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@correo.com"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <div className="pt-1 space-y-2.5">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  <span>Continuar con mi solicitud</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={buildWhatsAppUrl(directWhatsAppText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-[#F8FAFC] px-5 py-2.5 text-xs font-semibold text-[#059669] transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>O solicitar directo por WhatsApp sin llenar datos</span>
                </a>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 pt-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                <span>Tus datos se usan únicamente para emitir tu certificado digital.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
