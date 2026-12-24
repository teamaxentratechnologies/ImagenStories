import React, { useState } from 'react';
import { Camera } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  children?: React.ReactNode;
}

export function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  fallbackTitle,
  children,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-charcoal ${aspectClass} ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-obsidian text-ivory/75 border border-white/10"
        >
          <Camera className="w-6 h-6 text-champagne mb-2.5" strokeWidth={1.5} aria-hidden="true" />
          <span className="font-serif-display text-lg text-ivory">{fallbackTitle || alt}</span>
        </div>
      )}
      {children}
    </div>
  );
}
