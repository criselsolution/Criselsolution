import { useState } from 'react';
import {
  Check,
  ShieldCheck,
  ScanFace,
  MailCheck,
  Zap,
  Headphones,
  Menu,
  X,
  ArrowRight,
  ClipboardList,
  MapPin,
  Users,
  FileCheck2,
  CreditCard,
  UserCheck,
} from 'lucide-react';
import {
  SIGNATURE_PLANS,
  SignaturePlan,
  REQUIREMENTS_LIST,
  ACQUIRE_BENEFITS,
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
  buildWhatsAppUrl,
} from './data/plans';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { HeroSection } from './components/HeroSection';
import { RequestModal } from './components/RequestModal';
import { CriselLogo } from './components/CriselLogo';

const HERO_WHATSAPP_URL = buildWhatsAppUrl(
  'Hola, quiero asesoría para obtener mi firma electrónica con validación biométrica.'
);

const FLOATING_WHATSAPP_URL = buildWhatsAppUrl(
  'Hola, tengo una consulta sobre los planes de firma electrónica en Ecuador.'
);

const STEPS = [
  {
    number: '01',
    title: 'Elige tu vigencia y envíanos tus datos básicos',
    description:
      'Elige el tiempo que necesitas desde 7 días hasta 4 años y completa tus datos básicos en menos de un minuto.',
    icon: ClipboardList,
    detail: 'Cédula o RUC · Correo de entrega',
  },
  {
    number: '02',
    title: 'Valida tu identidad en segundos desde tu celular',
    description:
      'Realiza el reconocimiento facial biométrico con tu teléfono desde cualquier lugar del país, sin imprimir formularios ni ir a oficinas.',
    icon: ScanFace,
    detail: 'Biometría facial segura · 100% en línea',
  },
  {
    number: '03',
    title: 'Recibe tu firma electrónica lista en tu correo',
    description:
      'Descarga tu certificado digital en formato .p12 o token virtual el mismo día y empieza a facturar o firmar documentos al instante.',
    icon: MailCheck,
    detail: 'Entrega directa · Lista para usar',
  },
];

const METRICS = [
  {
    value: '+1,000',
    label: 'Clientes satisfechos',
    detail: 'Profesionales, contadores y empresas que confían en nuestra emisión.',
    icon: Users,
  },
  {
    value: '100%',
    label: 'Validación Biométrica',
    detail: 'Verificación facial segura desde tu teléfono sin trámites físicos.',
    icon: ShieldCheck,
  },
  {
    value: 'Todo el Ecuador',
    label: 'Atención a nivel nacional',
    detail: 'Emisión remota y soporte inmediato en las 24 provincias del país.',
    icon: MapPin,
  },
];

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<SignaturePlan | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openModalWithPlan = (plan: SignaturePlan | null) => {
    setSelectedPlan(
      plan ?? SIGNATURE_PLANS.find((p) => p.id === 'plan-2') ?? null
    );
    setModalOpen(true);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      {/* 1. Navbar (3-zone Top Bar Contract) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#"
            className="inline-flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0"
          >
            <CriselLogo variant="emblem" className="h-9 w-9" />
            <span>CRISEL Firma Digital</span>
          </a>

          {/* Zone 2: 3 concise anchor links */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600"
          >
            <a
              href="#beneficios"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Beneficios
            </a>
            <a
              href="#precios"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Planes y Precios
            </a>
            <a
              href="#nosotros"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Nosotros
            </a>
          </nav>

          {/* Zone 3: 1 primary action + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openModalWithPlan(null)}
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#2563EB] hover:bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Solicitar Firma
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0F172A] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
            <nav className="flex flex-col space-y-2 text-sm font-medium text-slate-700">
              <a
                href="#beneficios"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-2 rounded-lg hover:bg-[#F8FAFC]"
              >
                Beneficios
              </a>
              <a
                href="#precios"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-2 rounded-lg hover:bg-[#F8FAFC]"
              >
                Planes y Precios
              </a>
              <a
                href="#nosotros"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-2 rounded-lg hover:bg-[#F8FAFC]"
              >
                Nosotros
              </a>
            </nav>
            <button
              type="button"
              onClick={() => openModalWithPlan(null)}
              className="w-full rounded-lg bg-[#2563EB] hover:bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Solicitar Firma
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 2. Hero Section */}
        <HeroSection whatsappUrl={HERO_WHATSAPP_URL} />

        {/* 3. Sección: "Así de fácil: Solo con tu Biométrico" */}
        <section className="bg-[#F8FAFC] border-y border-slate-200/80 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#2563EB]">
                Proceso 100% remoto
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
                Así de fácil: Solo con tu Biométrico
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Eliminamos los requisitos complejos y los traslados físicos. Valida tu identidad desde tu celular en 3 pasos claros.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {STEPS.map((step) => {
                const IconComponent = step.icon;
                return (
                  <div
                    key={step.number}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 transition-transform duration-200 ease-out hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-100">
                        <span className="font-mono text-2xl font-bold text-[#2563EB] tabular-nums">
                          {step.number}.
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8FAFC] border border-slate-200 text-[#0F172A] group-hover:border-[#2563EB]/40 group-hover:text-[#2563EB] transition-colors">
                          <IconComponent className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="mt-5 text-lg font-bold text-[#0F172A] leading-snug">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    <p className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                      {step.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Sección única: Beneficios de adquirir tu firma (5 beneficios clave) */}
        <section id="beneficios" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#0891B2]">
                  Todo lo que recibes con CRISEL
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
                  Beneficios de adquirir tu firma electrónica
                </h2>
              </div>
              <p className="text-sm text-slate-500 max-w-sm">
                Incluidos en todas las vigencias sin costo adicional. Solo elige el tiempo que prefieras.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-6 gap-5">
              {ACQUIRE_BENEFITS.map((benefit, index) => {
                const benefitIcons = [
                  ScanFace,
                  FileCheck2,
                  MailCheck,
                  Headphones,
                  Zap,
                ];
                const IconComponent = benefitIcons[index] ?? ShieldCheck;
                const spanClass = index < 2 ? 'md:col-span-3' : 'md:col-span-2';
                return (
                  <div
                    key={benefit.title}
                    className={`${spanClass} rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-slate-300`}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECFEFF] border border-[#CFFAFE] text-[#0891B2]">
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#0F172A]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Sección: Oferta de Firmas Electrónicas (Precios y Requisitos) */}
        <section
          id="precios"
          className="bg-[#F8FAFC] border-y border-slate-200/80 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#2563EB]">
                Planes transparentes
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
                Elige la vigencia de tu Firma Electrónica
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Válida para trámites personales, facturación electrónica o representación de empresa. Misma seguridad y tecnología en todas las vigencias.
              </p>
            </div>

            {/* Standout Deep-Navy Requirements Panel (No Parentheses) */}
            <div className="mt-10 relative overflow-hidden rounded-2xl bg-[#0F172A] text-white p-6 sm:p-8 shadow-md">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 right-0 h-64 w-64 rounded-full bg-radial from-[#06B6D4]/20 via-[#2563EB]/10 to-transparent blur-2xl"
              />

              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#22D3EE]">
                    Emisión ágil y sin complicaciones
                  </p>
                  <h3 className="mt-1 text-lg sm:text-2xl font-bold text-white">
                    Requisitos indispensables para tu solicitud
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                  Solo necesitas cumplir con estos tres puntos para iniciar tu validación biométrica desde el celular.
                </p>
              </div>

              <div className="relative mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-white/10">
                {REQUIREMENTS_LIST.map((req, index) => {
                  const reqIcons = [CreditCard, MailCheck, UserCheck];
                  const IconComponent = reqIcons[index] ?? Check;
                  return (
                    <div
                      key={req.title}
                      className={`flex items-start gap-4 ${
                        index === 0
                          ? 'md:pr-6'
                          : index === 1
                          ? 'md:px-6'
                          : 'md:pl-6'
                      }`}
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 border border-white/15 text-[#22D3EE] shrink-0">
                        <IconComponent className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-mono text-xs font-semibold text-[#22D3EE] tabular-nums">
                          Requisito 0{index + 1}
                        </p>
                        <h4 className="mt-0.5 text-base font-bold text-white">
                          {req.title}
                        </h4>
                        <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {req.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="relative mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-slate-300">
                <p>
                  <span className="font-semibold text-white">Para representantes de empresas:</span>{' '}
                  ten también a la mano el RUC y nombramiento vigente.
                </p>
                <span className="font-semibold text-[#34D399] whitespace-nowrap">
                  Sin formularios impresos · 100% en línea
                </span>
              </div>
            </div>

            {/* 6 Unified Pricing Cards (3x2 balanced grid) */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {SIGNATURE_PLANS.map((plan) => {
                const isPopular = Boolean(plan.isPopular);
                return (
                  <div
                    key={plan.id}
                    className={`flex flex-col justify-between rounded-2xl bg-white transition-transform duration-200 ease-out hover:-translate-y-0.5 overflow-hidden ${
                      isPopular
                        ? 'border-2 border-[#2563EB] shadow-md'
                        : 'border border-slate-200'
                    }`}
                  >
                    <div>
                      {isPopular ? (
                        <div className="bg-[#2563EB] px-4 py-1.5 text-center text-xs font-semibold tracking-wide text-white">
                          Más vendido
                        </div>
                      ) : (
                        <div className="h-1 bg-transparent" aria-hidden="true" />
                      )}

                      <div className="p-6">
                        <h3 className="text-xl font-bold text-[#0F172A]">
                          {plan.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {plan.format}
                        </p>

                        <div className="mt-5 flex items-baseline gap-1.5">
                          <span className="font-display text-4xl font-extrabold text-[#0F172A] tabular-nums">
                            ${plan.price}
                          </span>
                          <span className="text-xs font-medium text-slate-500">
                            + IVA
                          </span>
                        </div>

                        {/* Short comparison in green */}
                        <p className="mt-2 text-xs font-semibold text-[#059669] tabular-nums">
                          {plan.savingsNote}
                        </p>
                      </div>
                    </div>

                    {/* Attractive closing phrase (non-green) + CTA */}
                    <div className="px-6 pb-6 pt-1 space-y-4">
                      <p className="border-t border-slate-100 pt-4 text-sm font-medium text-[#0F172A] leading-snug">
                        {plan.bottomPitch}
                      </p>
                      <button
                        type="button"
                        onClick={() => openModalWithPlan(plan)}
                        className={`w-full rounded-xl px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          isPopular
                            ? 'bg-[#2563EB] hover:bg-blue-700 text-white'
                            : 'bg-[#0F172A] hover:bg-slate-800 text-white'
                        }`}
                      >
                        Solicitar este plan
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Sección: Nosotros (Respaldo y Confianza) */}
        <section id="nosotros" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Text */}
              <div className="lg:col-span-6 space-y-5">
                <div className="flex flex-wrap items-center gap-4">
                  <CriselLogo variant="full" className="h-24 w-40 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-[#059669]">
                      Respaldo y Confianza
                    </p>
                    <p className="text-xs font-medium text-slate-500 mt-0.5">
                      CRISEL Solutions · Conectamos ideas con soluciones
                    </p>
                  </div>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
                  Simplificamos la identidad digital en todo el Ecuador
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  En <strong className="font-semibold text-[#0F172A]">CRISEL Solutions</strong> eliminamos los trámites lentos y presenciales al momento de obtener una firma electrónica. Conectamos la seguridad jurídica de la certificación digital ecuatoriana con un proceso biométrico moderno, ágil y humano.
                </p>
                <p className="text-base text-slate-600 leading-relaxed">
                  Ya sea para facturar en el SRI, firmar contratos privados, gestionar trámites en Quipux o participar en licitaciones del SERCOP, nuestro equipo te acompaña paso a paso hasta que tu firma quede instalada y funcionando.
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => openModalWithPlan(null)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-[#F8FAFC] px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors cursor-pointer"
                  >
                    <span>Solicitar emisión ahora</span>
                    <ArrowRight className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right Column: Key Metrics Cards */}
              <div className="lg:col-span-6 space-y-4">
                {METRICS.map((metric) => {
                  const IconComponent = metric.icon;
                  return (
                    <div
                      key={metric.label}
                      className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-slate-200 text-[#2563EB] shrink-0">
                        <IconComponent className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] tabular-nums">
                            {metric.value}
                          </span>
                          <span className="text-base font-bold text-[#0F172A]">
                            {metric.label}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-slate-600">
                          {metric.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 7. Footer Minimalista */}
      <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
            <div className="md:col-span-6 space-y-3">
              <div className="inline-flex items-center gap-2.5 text-lg font-bold text-white">
                <CriselLogo variant="emblem" className="h-9 w-9 border-white/20" />
                <span>CRISEL Solutions · Firma Digital</span>
              </div>
              <p className="text-sm text-slate-400 max-w-md leading-relaxed">
                Conectamos ideas con soluciones. Emisión y gestión de certificados de firma electrónica con validación biométrica en línea, conforme a la Ley de Comercio Electrónico, Firmas Electrónicas y Mensajes de Datos de la República del Ecuador.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-sm font-semibold text-white">Enlaces rápidos</p>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#beneficios" className="hover:text-white transition-colors">
                    Beneficios
                  </a>
                </li>
                <li>
                  <a href="#precios" className="hover:text-white transition-colors">
                    Planes y Precios
                  </a>
                </li>
                <li>
                  <a href="#nosotros" className="hover:text-white transition-colors">
                    Nosotros
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-sm font-semibold text-white">Contacto directo</p>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a
                    href={FLOATING_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#34D399] hover:text-emerald-300 transition-colors font-medium"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span className="font-mono tabular-nums">{WHATSAPP_DISPLAY}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="hover:text-white transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li className="text-xs text-slate-500">
                  Atención nacional · Ecuador
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} CRISEL Solutions. Todos los derechos reservados.</p>
            <p>Válida para SRI · Quipux · SENAE · SERCOP</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (compact, respects 15% mobile sticky cap) */}
      <a
        href={FLOATING_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Asesoría directa por WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#10B981] hover:bg-[#059669] text-white px-4 py-3 sm:px-5 sm:py-3.5 shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
          WhatsApp
        </span>
      </a>

      {/* Quick Request Modal */}
      <RequestModal
        isOpen={modalOpen}
        initialPlan={selectedPlan}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
