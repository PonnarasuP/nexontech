import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#ECEEF2] via-[#E2E5EB] to-[#D8DCE4] dark:from-[#17191F] dark:via-[#1D2028] dark:to-[#121419] text-[#525866] dark:text-[#9CA3AF] p-6 text-center ${className}`}
      >
        <Layers className="w-8 h-8 opacity-70" aria-hidden="true" />
        <span className="text-sm font-medium max-w-xs">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
