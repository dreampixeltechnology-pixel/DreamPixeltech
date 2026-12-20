import Image from 'next/image';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md';
  showTagline?: boolean;
}

export default function BrandLogo({ tone = 'light', size = 'md', showTagline = false }: BrandLogoProps) {
  const imgSize = size === 'sm' ? 30 : 36;
  const titleColor = tone === 'dark' ? 'text-white' : 'text-[#0C1A33]';
  const titleSize = size === 'sm' ? 'text-[17px]' : 'text-[19px]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`relative inline-flex items-center justify-center shrink-0 ${
          tone === 'dark' ? 'rounded-lg bg-white p-1' : ''
        }`}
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
        <span className={`font-display font-extrabold tracking-[-0.03em] ${titleSize} ${titleColor}`}>
          Dream Pixel
        </span>
        {showTagline && (
          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.26em] text-[#F97316]">
            Technology
          </span>
        )}
      </span>
    </span>
  );
}
