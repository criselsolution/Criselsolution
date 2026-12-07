export type DurationKey = '7d' | '30d' | '1y' | '2y' | '3y' | '4y';

export interface SignaturePlan {
  id: string;
  durationKey: DurationKey;
  title: string;
  price: number;
  savingsNote: string;
  bottomPitch: string;
  isPopular?: boolean;
  format: string;
}

export interface PlanHighlightItem {
  title: string;
  description: string;
}

export const WHATSAPP_NUMBER = '593995169542';
export const WHATSAPP_DISPLAY = '0995 169 542';
export const CONTACT_EMAIL = 'criselsolution@gmail.com';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const REQUIREMENTS_LIST: PlanHighlightItem[] = [
  {
    title: 'Cédula o pasaporte vigente',
    description: 'Documento original a color, en buen estado y totalmente legible.',
  },
  {
    title: 'Correo electrónico bien digitado',
    description: 'Cuenta personal activa; allí recibirás tu certificado y acceso.',
  },
  {
    title: 'Ser mayor de edad',
    description: 'Titular mayor de 18 años para completar la validación biométrica.',
  },
];

export const ACQUIRE_BENEFITS: PlanHighlightItem[] = [
  {
    title: 'Validación biométrica',
    description: 'Proceso en línea desde tu celular, sin filas ni oficinas.',
  },
  {
    title: 'Trámites y urgencias',
    description: 'Válida para SRI, Quipux, SENAE, SERCOP y firma urgente.',
  },
  {
    title: 'Entrega digital',
    description: 'Recibe tu firma en formato .p12 o token directo en tu correo.',
  },
  {
    title: 'Asesoría incluida',
    description: 'Acompañamiento directo por WhatsApp en cada paso.',
  },
  {
    title: 'Emisión el mismo día',
    description: 'Activación rápida con total validez legal en el Ecuador.',
  },
];

export const SIGNATURE_PLANS: SignaturePlan[] = [
  {
    id: 'plan-7d',
    durationKey: '7d',
    title: '7 Días',
    price: 9,
    savingsNote: 'Vigencia corta de 7 días calendario',
    bottomPitch: 'Resuelve un trámite urgente hoy mismo sin complicaciones.',
    format: 'Archivo .p12 o Token virtual · Uso personal o empresa',
  },
  {
    id: 'plan-30d',
    durationKey: '30d',
    title: '30 Días',
    price: 12,
    savingsNote: 'Por solo $3 más que el plan de 7 días',
    bottomPitch: 'Un mes completo para firmar y facturar a tu ritmo.',
    format: 'Archivo .p12 o Token virtual · Uso personal o empresa',
  },
  {
    id: 'plan-1',
    durationKey: '1y',
    title: '1 Año',
    price: 16,
    savingsNote: 'Equivalente a $16.00 al año',
    bottomPitch: 'Ideal para comenzar y realizar tus trámites.',
    format: 'Archivo .p12 o Token virtual · Uso personal o empresa',
  },
  {
    id: 'plan-2',
    durationKey: '2y',
    title: '2 Años',
    price: 24,
    savingsNote: 'Ahorra $8 frente al plan anual ($12.00/año)',
    bottomPitch: 'Más tiempo de tranquilidad y mayor ahorro.',
    isPopular: true,
    format: 'Archivo .p12 o Token virtual · Uso personal o empresa',
  },
  {
    id: 'plan-3',
    durationKey: '3y',
    title: '3 Años',
    price: 35,
    savingsNote: 'Ahorra $13 frente a planes anuales ($11.67/año)',
    bottomPitch: 'Menor costo anual para tus actividades.',
    format: 'Archivo .p12 o Token virtual · Uso personal o empresa',
  },
  {
    id: 'plan-4',
    durationKey: '4y',
    title: '4 Años',
    price: 45,
    savingsNote: 'Ahorra $19 frente a planes anuales ($11.25/año)',
    bottomPitch: 'Una inversión inteligente a largo plazo.',
    format: 'Archivo .p12 o Token virtual · Uso personal o empresa',
  },
];
