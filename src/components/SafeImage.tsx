import { useState } from 'react';
import { Zap } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackLabel = 'Atlas do Mecânico',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#193256] via-[#1f3d69] to-[#122642] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Zap className="mb-2 h-8 w-8 text-[#9FEF38]" aria-hidden="true" />
        <span className="font-display text-sm font-bold tracking-wide text-white/90 uppercase">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
