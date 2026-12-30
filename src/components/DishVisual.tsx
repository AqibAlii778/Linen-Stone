import { useState } from 'react';
import type { MenuItem, PlateMotif } from '../data/restaurant';

interface DishVisualProps {
  item: MenuItem;
  className?: string;
  compact?: boolean;
}

function MotifGlyph({
  motif,
  strokeClass,
}: {
  motif: PlateMotif;
  strokeClass: string;
}) {
  switch (motif) {
    case 'botanical':
      return (
        <svg
          viewBox="0 0 64 64"
          className={`h-11 w-11 ${strokeClass}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          aria-hidden="true"
        >
          <path d="M32 52V14" strokeLinecap="round" />
          <path d="M32 38C22 36 16 29 17 20C26 20 32 27 32 38Z" />
          <path d="M32 29C42 27 48 20 47 12C38 12 32 19 32 29Z" />
          <path d="M24 52H40" strokeLinecap="round" />
        </svg>
      );
    case 'ember':
      return (
        <svg
          viewBox="0 0 64 64"
          className={`h-11 w-11 ${strokeClass}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          aria-hidden="true"
        >
          <path d="M16 46L48 14" strokeLinecap="round" />
          <path d="M20 34L30 44" strokeLinecap="round" />
          <path d="M28 26L38 36" strokeLinecap="round" />
          <path d="M36 18L46 28" strokeLinecap="round" />
          <circle cx="15" cy="47" r="3" />
          <path d="M14 52H50" strokeLinecap="round" opacity="0.55" />
        </svg>
      );
    case 'hearth':
      return (
        <svg
          viewBox="0 0 64 64"
          className={`h-11 w-11 ${strokeClass}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          aria-hidden="true"
        >
          <circle cx="32" cy="34" r="19" />
          <circle cx="32" cy="34" r="12" opacity="0.6" />
          <path d="M32 11C35 16 39 18 39 24C39 28 36 31 32 31C28 31 25 28 25 24C25 20 28 17 32 11Z" />
        </svg>
      );
    case 'wave':
      return (
        <svg
          viewBox="0 0 64 64"
          className={`h-11 w-11 ${strokeClass}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          aria-hidden="true"
        >
          <path
            d="M12 28C18 22 26 22 32 28C38 34 46 34 52 28"
            strokeLinecap="round"
          />
          <path
            d="M12 37C18 31 26 31 32 37C38 43 46 43 52 37"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="32" cy="18" r="3" />
          <path d="M18 48H46" strokeLinecap="round" opacity="0.5" />
        </svg>
      );
    case 'pastry':
      return (
        <svg
          viewBox="0 0 64 64"
          className={`h-11 w-11 ${strokeClass}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          aria-hidden="true"
        >
          <path d="M14 40C14 27 22 20 32 20C42 20 50 27 50 40H14Z" />
          <path d="M10 44H54" strokeLinecap="round" />
          <path d="M32 14V20" strokeLinecap="round" />
          <circle cx="32" cy="12" r="2" />
          <path d="M22 40V30M32 40V26M42 40V30" opacity="0.5" />
        </svg>
      );
    case 'glass':
    default:
      return (
        <svg
          viewBox="0 0 64 64"
          className={`h-11 w-11 ${strokeClass}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          aria-hidden="true"
        >
          <path d="M20 14H44L41 34C40.5 38 36.8 41 32 41C27.2 41 23.5 38 23 34L20 14Z" />
          <path d="M32 41V52" strokeLinecap="round" />
          <path d="M24 52H40" strokeLinecap="round" />
          <path d="M22 24H42" strokeLinecap="round" opacity="0.6" />
        </svg>
      );
  }
}

export function DishVisual({
  item,
  className = '',
  compact = false,
}: DishVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const showPhoto = Boolean(item.image) && !imgFailed;

  const surfaceStyles =
    item.plateVariant === 'linen'
      ? {
          bg: 'bg-gradient-to-br from-[#F2ECE1] via-[#E9E0D1] to-[#DCD1BF]',
          ring: 'border-[#1B1A17]/15',
          stroke: 'text-[#8F681D]',
          label: 'text-[#5A544A]',
          title: 'text-[#1B1A17]',
        }
      : item.plateVariant === 'amber'
        ? {
            bg: 'bg-gradient-to-br from-[#2B2318] via-[#211C15] to-[#171512]',
            ring: 'border-[#D4A548]/30',
            stroke: 'text-[#D4A548]',
            label: 'text-[#D4A548]/90',
            title: 'text-[#F5EFE6]',
          }
        : {
            bg: 'bg-gradient-to-br from-[#22211E] via-[#1B1A17] to-[#141412]',
            ring: 'border-[#F5EFE6]/12',
            stroke: 'text-[#D4A548]',
            label: 'text-[#C2B8A8]',
            title: 'text-[#F5EFE6]',
          };

  if (showPhoto && item.image) {
    const scaleStyle =
      item.imageScale && item.imageScale > 1
        ? {
            objectPosition: item.objectPosition ?? 'center',
            transform: `scale(${item.imageScale})`,
            transformOrigin: item.objectPosition ?? 'center',
          }
        : item.objectPosition
          ? { objectPosition: item.objectPosition }
          : undefined;

    return (
      <div
        className={`relative overflow-hidden bg-[#1b1a17] ${className}`}
      >
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          <img
            src={item.image}
            alt={item.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            style={scaleStyle}
            className="h-full w-full object-cover"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141412]/35 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={item.imageAlt}
      className={`relative flex flex-col items-center justify-center overflow-hidden ${surfaceStyles.bg} ${className}`}
    >
      {/* Subtle geometric plate ring */}
      <div
        aria-hidden="true"
        className={`flex flex-col items-center justify-center rounded-full border ${surfaceStyles.ring} ${
          compact ? 'h-12 w-12' : 'h-36 w-36'
        }`}
      >
        <div
          className={compact ? 'scale-50' : ''}
        >
          <MotifGlyph motif={item.motif} strokeClass={surfaceStyles.stroke} />
        </div>
      </div>

      {!compact && (
        <div className="mt-4 flex flex-col items-center px-6 text-center">
          <span
            className={`text-[11px] font-medium tracking-[0.14em] ${surfaceStyles.label}`}
          >
            {item.category}
            {item.note ? ` · ${item.note}` : ''}
          </span>
        </div>
      )}
    </div>
  );
}
