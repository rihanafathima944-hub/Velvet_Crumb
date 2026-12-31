import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  label?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  label,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F3EDE3] text-[#6F5B52] ${className}`}
      >
        <UtensilsCrossed className="w-7 h-7 stroke-[1.25] text-[#C5A059] mb-2" aria-hidden="true" />
        <span className="font-serif text-lg tracking-wide text-[#2C1E18] px-4 text-center">
          {label || alt}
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
