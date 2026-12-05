import React from 'react';

export type MonogramVariant = 'primary' | 'lockup' | 'favicon' | 'monochrome';

interface ExlMonogramProps {
  variant?: MonogramVariant;
  className?: string;
  size?: number;
  tone?: 'champagne' | 'ivory' | 'espresso' | 'embossed' | 'bronze';
}

/**
 * Architectural interlocked EXL Monogram:
 * - Left vertical spine anchors the E with sculpted horizontal bars.
 * - Central X forms the structural fulcrum, sharing upper/lower diagonals with the E's crossbar and L's vertical upright.
 * - Right L extends from the shared baseline with clean bevel proportions.
 */
export const ExlMonogram: React.FC<ExlMonogramProps> = ({
  variant = 'primary',
  className = '',
  size = 44,
  tone = 'champagne',
}) => {
  const gradId = React.useId();

  const fillRef =
    tone === 'champagne'
      ? `url(#${gradId})`
      : tone === 'bronze'
        ? '#7D5122'
        : tone === 'ivory'
          ? '#F4EFE6'
          : tone === 'embossed'
            ? '#3B281D'
            : '#1A110B';

  const frameStroke =
    tone === 'champagne'
      ? `url(#${gradId})`
      : tone === 'bronze'
        ? 'rgba(125,81,34,0.45)'
        : tone === 'ivory'
          ? 'rgba(244,239,230,0.45)'
          : tone === 'embossed'
            ? 'rgba(200,162,107,0.28)'
            : 'rgba(26,17,11,0.35)';

  if (variant === 'favicon') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="EXL Mark"
      >
        <defs>
          <linearGradient id={gradId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E6C99B" />
            <stop offset="50%" stopColor="#C8A26B" />
            <stop offset="100%" stopColor="#8F6B3B" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="58" height="58" rx="6" fill="#120D0A" stroke={frameStroke} strokeWidth="1.5" />
        {/* Interlocked E-X-L */}
        <path
          d="M14 18H28V21.2H17.8V30.2H26V33.4H17.8V42.8H28V46H14V18Z"
          fill={fillRef}
        />
        <path
          d="M25.5 18H30.2L35.2 26.8L40.2 18H44.8L37.6 30.8L45.4 46H40.6L35 35L29.4 46H24.6L32.4 30.8L25.5 18Z"
          fill={fillRef}
        />
        <path
          d="M43 18H46.8V42.8H53.5V46H43V18Z"
          fill={fillRef}
        />
      </svg>
    );
  }

  const monogramSvg = (
    <svg
      width={size}
      height={Math.round(size * 0.72)}
      viewBox="0 0 140 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-label="EXL Monogram"
    >
      <defs>
        <linearGradient id={gradId} x1="10" y1="10" x2="130" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F0D8B0" />
          <stop offset="48%" stopColor="#C8A26B" />
          <stop offset="100%" stopColor="#8A6434" />
        </linearGradient>
      </defs>
      {/* Subtle architectural outer chamfer frame */}
      <path
        d="M10 14L18 6H122L130 14V86L122 94H18L10 86V14Z"
        stroke={frameStroke}
        strokeWidth="1.25"
        opacity="0.7"
      />
      {/* Left E stem + bars interlocking toward central X */}
      <path
        d="M25 22H54V27.5H31.5V46.5H50.5V52H31.5V72.5H54V78H25V22Z"
        fill={fillRef}
      />
      {/* Central sculpted X fulcrum piercing the shared horizontal axis */}
      <path
        d="M48.5 22H57.5L70 43.2L82.5 22H91.5L74.5 49.5L92.5 78H83.2L70 55.8L56.8 78H47.5L65.5 49.5L48.5 22Z"
        fill={fillRef}
      />
      {/* Precision bridge notch connecting E crossbar & X waist */}
      <rect x="46" y="48.2" width="14" height="3.2" fill={fillRef} />
      {/* Right L sharing the upper vertical axis and grounding the baseline */}
      <path
        d="M90.5 22H97V72.5H116.5V78H90.5V22Z"
        fill={fillRef}
      />
      {/* Fine horizontal hardware pin accents */}
      <circle cx="19" cy="50" r="1.4" fill={fillRef} opacity="0.65" />
      <circle cx="121" cy="50" r="1.4" fill={fillRef} opacity="0.65" />
    </svg>
  );

  if (variant === 'lockup') {
    return (
      <div className={`inline-flex max-w-full items-center gap-3.5 text-left sm:gap-4 ${className}`}>
        {monogramSvg}
        <div
          className={`h-9 w-px shrink-0 ${
            tone === 'espresso' ? 'bg-[#8B4A24]/35' : 'bg-[#C8A26B]/35'
          }`}
          aria-hidden="true"
        />
        <div className="flex min-w-0 flex-col items-start text-left">
          <span
            className={`font-display text-lg font-semibold leading-none tracking-[0.22em] ${
              tone === 'espresso' ? 'text-[#1A110B]' : 'text-[#F4EFE6]'
            }`}
          >
            EXL
          </span>
          <span
            className={`mt-1.5 text-[10px] font-semibold leading-snug tracking-[0.16em] uppercase sm:tracking-[0.22em] ${
              tone === 'espresso' ? 'text-[#8B4A24]' : 'text-[#C8A26B]'
            }`}
          >
            Exceptional Leather Apparels
          </span>
        </div>
      </div>
    );
  }

  return <span className={`inline-flex items-center ${className}`}>{monogramSvg}</span>;
};
