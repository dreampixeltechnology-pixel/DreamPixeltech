import Image from 'next/image';

interface BrandLogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md';
  showTagline?: boolean;
}

export default function BrandLogo({ tone = 'dark', size = 'md', showTagline = false }: BrandLogoProps) {
  const iconBox = size === 'sm' ? 'h-8 w-8 rounded-lg p-1' : 'h-10 w-10 rounded-xl p-1.5';
  const imgSize = size === 'sm' ? 24 : 28;
  const titleColor = tone === 'dark' ? 'text-white' : 'text-[#0B1222]';
  const titleSize = size === 'sm' ? 'text-base' : 'text-[17px]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`relative inline-flex items-center justify-center bg-white shadow-sm ring-1 ring-slate-200/80 shrink-0 ${iconBox}`}
      >
        <Image
          src="/images/dp-logo-mark.webp"
          alt="DreamPixel Technology logo"
          width={imgSize}
          height={imgSize}
          priority
          className="object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display font-bold tracking-tight ${titleSize} ${titleColor}`}>
          Dream <span className="text-[#F97316]">Pixel</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] ${
              tone === 'dark' ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Technology
          </span>
        )}
      </span>
    </span>
  );
}
