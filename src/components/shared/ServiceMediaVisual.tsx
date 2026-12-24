import React from 'react';
import { PhotographyService } from '../../types';
import { MediaFrame } from '../ui/MediaFrame';

interface ServiceMediaVisualProps {
  service: PhotographyService;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
}

export function ServiceMediaVisual({
  service,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
}: ServiceMediaVisualProps) {
  if (service.mediaRef.type === 'photo' && service.mediaRef.imageUrl) {
    return (
      <MediaFrame
        src={service.mediaRef.imageUrl}
        alt={service.mediaRef.alt}
        aspectClass={aspectClass}
        className={className}
        imgClassName={imgClassName}
        fallbackTitle={service.name}
      />
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-obsidian text-ivory flex flex-col justify-between p-6 border border-white/10 ${aspectClass} ${className}`}
      role="img"
      aria-label={service.mediaRef.alt}
    >
      {/* Subtle architectural viewfinder linework */}
      <svg
        viewBox="0 0 240 180"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M24 44V24H44 M216 44V24H196 M24 136V156H44 M216 136V156H196"
          fill="none"
          stroke="#C6A66B"
          strokeWidth="1"
        />
        <line x1="120" y1="78" x2="120" y2="102" stroke="#C6A66B" strokeWidth="0.75" />
        <line x1="108" y1="90" x2="132" y2="90" stroke="#C6A66B" strokeWidth="0.75" />
        <circle cx="120" cy="90" r="28" fill="none" stroke="#C6A66B" strokeWidth="0.5" />
      </svg>

      <div className="relative flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-champagne/90 tabular-nums">
        <span>{service.mediaRef.plateCode}</span>
        <span>Studio Plate</span>
      </div>

      <div className="relative">
        <p className="text-[11px] text-ivory/60 mb-1">{service.category}</p>
        <p className="font-serif-display text-2xl md:text-[1.75rem] leading-[1.15] text-ivory">
          {service.name}
        </p>
      </div>
    </div>
  );
}
