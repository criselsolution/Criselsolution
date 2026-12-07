interface CriselLogoProps {
  variant?: 'emblem' | 'full';
  className?: string;
}

const CRISEL_LOGO_SRC =
  '/assets/aistudio/Gemini_Generated_Image_5k0wdp5k0wdp5k0w_26ea13db.jpg';

export function CriselLogo({ variant = 'emblem', className = '' }: CriselLogoProps) {
  if (variant === 'full') {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-slate-200 bg-white flex items-center justify-center p-2 select-none ${className}`}
      >
        <img
          src={CRISEL_LOGO_SRC}
          alt="Logo oficial de CRISEL Solutions"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain scale-[1.28] translate-y-[4%]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-slate-200 bg-white shrink-0 select-none ${className}`}
    >
      <img
        src={CRISEL_LOGO_SRC}
        alt="Emblema oficial de CRISEL Solutions"
        referrerPolicy="no-referrer"
        className="absolute left-1/2 top-1/2 max-w-none w-[210%] h-auto pointer-events-none"
        style={{ transform: 'translate(-50%, -30.5%)' }}
      />
    </div>
  );
}
