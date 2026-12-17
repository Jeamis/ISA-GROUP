import { ImageOff } from 'lucide-react';
import { useState } from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspect?: '16/9' | '4/3' | '3/2' | '1/1';
  fillDesktop?: boolean;
  rounded?: boolean;
  priority?: boolean;
  className?: string;
}

const ASPECT_CLASSES: Record<NonNullable<MediaFrameProps['aspect']>, string> = {
  '16/9': 'aspect-[16/9]',
  '4/3': 'aspect-[4/3]',
  '3/2': 'aspect-[3/2]',
  '1/1': 'aspect-square',
};

export function MediaFrame({
  src,
  alt,
  aspect = '4/3',
  fillDesktop = false,
  rounded = true,
  priority = false,
  className = '',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  const aspectClass = fillDesktop
    ? `${ASPECT_CLASSES[aspect]} lg:aspect-auto lg:h-full`
    : ASPECT_CLASSES[aspect];

  const radiusClass = rounded ? 'rounded-xl' : 'rounded-none';

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#E8EDE9] ${radiusClass} ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${fillDesktop ? 'lg:absolute lg:inset-0' : ''}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-[#0F4C3A]">
          <ImageOff className="h-6 w-6 opacity-60" aria-hidden="true" />
          <span className="text-xs font-medium text-[#4B5751]">{alt}</span>
        </div>
      )}
    </div>
  );
}
