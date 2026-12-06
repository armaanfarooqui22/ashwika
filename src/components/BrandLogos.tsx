import { useState } from 'react';
import { COMPANY_META } from '../data/content';
import { assetUrl } from '../utils/assets';

interface AshwikaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showLegalSubline?: boolean;
  className?: string;
}

export function AshwikaLogo({
  size = 'md',
  showLegalSubline = false,
  className = '',
}: AshwikaLogoProps) {
  const [imgError, setImgError] = useState(false);

  const iconSize = {
    sm: 'h-8 w-auto max-w-[36px]',
    md: 'h-10 w-auto max-w-[44px]',
    lg: 'h-12 w-auto max-w-[54px]',
  }[size];

  const textSize = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl',
  }[size];

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      {!imgError ? (
        <img
          src={assetUrl('/logo/ashwika-mark.png')}
          alt="Ashwika Group"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`${iconSize} object-contain block shrink-0`}
        />
      ) : (
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B93D8] font-hub-display text-sm font-bold text-white shrink-0">
          A
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span
          className={`font-hub-display font-bold tracking-tight text-white whitespace-nowrap ${textSize}`}
        >
          {COMPANY_META.brandMark}
        </span>
        {showLegalSubline && (
          <span className="mt-0.5 text-[11px] font-medium text-slate-400 whitespace-nowrap">
            {COMPANY_META.subMark}
          </span>
        )}
      </span>
    </span>
  );
}

interface ZenLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showMarketedBy?: boolean;
  className?: string;
}

export function ZenLogo({
  size = 'md',
  showMarketedBy = false,
  className = '',
}: ZenLogoProps) {
  const [imgError, setImgError] = useState(false);

  const imgHeight = {
    sm: 'h-8 sm:h-9',
    md: 'h-11 sm:h-12',
    lg: 'h-14 sm:h-16',
  }[size];

  return (
    <span className={`inline-flex flex-col items-start shrink-0 ${className}`}>
      {!imgError ? (
        <img
          src={assetUrl('/logos/zen-logo-exact.png')}
          alt="Zen Entertainment"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`${imgHeight} w-auto object-contain block`}
        />
      ) : (
        <span className="font-zen-display text-xl font-bold tracking-wide text-[#E8B04A] whitespace-nowrap">
          Zen Entertainment
        </span>
      )}
      {showMarketedBy && (
        <span className="mt-1 text-[11px] text-slate-400 whitespace-nowrap">
          {COMPANY_META.zenTag}
        </span>
      )}
    </span>
  );
}
