import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ShieldCheck,
  ArrowRight,
  Smartphone,
  CalendarCheck2,
  Headphones,
  Lock,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  whatsappUrl: string;
}

const HERO_ILLUSTRATION_SRC =
  '/assets/aistudio/Gemini_Generated_Image_o0fgbao0fgbao0fg_9acef3de.jpg';

const HERO_FEATURES = [
  {
    label: 'Validación desde tu celular.',
    icon: Smartphone,
  },
  {
    label: 'Planes desde 7 días hasta 4 años.',
    icon: CalendarCheck2,
  },
  {
    label: 'Asesoría personalizada.',
    icon: Headphones,
  },
];

export function HeroSection({ whatsappUrl }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const easeCurve: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC]/70 to-white py-12 sm:py-16 lg:py-22">
      {/* Subtle architectural background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-radial from-[#06B6D4]/10 via-[#2563EB]/5 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[340px] w-[340px] rounded-full bg-radial from-[#2563EB]/6 via-transparent to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Typography, CTAs & Key Features */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: easeCurve }}
          >
            {/* Top Label */}
            <p className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold tracking-[0.09em] text-[#0E7490] mb-4">
              <ShieldCheck
                className="h-4 w-4 text-[#06B6D4] shrink-0"
                strokeWidth={2.25}
                aria-hidden="true"
              />
              <span>SEGURIDAD Y CONFIANZA EN CADA FIRMA.</span>
            </p>

            {/* Primary H1 with visual emphasis on "firma electrónica" */}
            <h1 className="text-[clamp(2.25rem,4.3vw,3.65rem)] font-extrabold tracking-[-0.025em] text-[#0F172A] leading-[1.08] text-balance">
              Tu{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-[#2563EB] via-[#0284C7] to-[#06B6D4] bg-clip-text text-transparent">
                  firma electrónica
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-1 h-[3px] rounded-full bg-gradient-to-r from-[#2563EB]/80 to-[#06B6D4]/90"
                />
              </span>
              , el poder de hacer todo desde donde estés.
            </h1>

            {/* Highlighted Subtitle */}
            <p className="mt-5 text-lg sm:text-xl font-bold tracking-tight text-[#0F172A]">
              Rápida, segura y{' '}
              <span className="text-[#0E7490]">100% digital.</span>
            </p>

            {/* Description */}
            <p className="mt-3 text-base sm:text-[17px] text-slate-600 leading-[1.65] max-w-xl">
              Olvídate de los trámites complicados. Obtén tu firma electrónica mediante validación biométrica y úsala para tus documentos, facturación electrónica y trámites en línea.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#precios"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-6 py-4 text-sm font-bold tracking-wide text-white shadow-sm shadow-[#2563EB]/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#2563EB]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
              >
                <span>QUIERO MI FIRMA ELECTRÓNICA</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white hover:border-[#06B6D4]/60 hover:bg-[#ECFEFF]/50 px-6 py-4 text-sm font-bold tracking-wide text-[#0F172A] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#10B981] transition-transform duration-200 group-hover:scale-110" />
                <span>ASESORÍA POR WHATSAPP</span>
              </a>
            </div>

            {/* 3 Highlighted Characteristics */}
            <div className="mt-9 pt-7 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              {HERO_FEATURES.map((feature) => {
                const IconComponent = feature.icon;
                return (
                  <div
                    key={feature.label}
                    className="flex items-center gap-3 text-sm font-medium text-[#0F172A]"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#ECFEFF] border border-[#CFFAFE] text-[#0891B2] shrink-0">
                      <IconComponent className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="leading-snug">{feature.label}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Technological Digital Signature Illustration */}
          <motion.div
            className="lg:col-span-5"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: easeCurve }}
          >
            <div className="relative rounded-3xl border border-slate-200/90 bg-white p-3 sm:p-4 shadow-[0_24px_60px_-28px_rgba(37,99,235,0.24)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F8FAFC]">
                {!imageError ? (
                  <img
                    src={HERO_ILLUSTRATION_SRC}
                    alt="Profesional utilizando su firma electrónica digital desde una tablet con verificación de seguridad"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EFF6FF] via-white to-[#ECFEFF] p-6 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-md">
                      <ShieldCheck className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-semibold text-[#0F172A]">
                      Firma Electrónica Certificada
                    </p>
                    <p className="text-xs text-slate-500">
                      Seguridad biométrica y validez legal en Ecuador
                    </p>
                  </div>
                )}
              </div>

              {/* Clean bottom verification bar (unboxed metadata, no floating pills) */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs text-slate-600">
                <div className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
                  <Lock className="h-3.5 w-3.5 text-[#0891B2]" aria-hidden="true" />
                  <span>Cifrado certificado · Emisión en Ecuador</span>
                </div>
                <div className="font-mono text-[11px] font-semibold text-[#2563EB]">
                  SRI · Quipux · SENAE · SERCOP
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
