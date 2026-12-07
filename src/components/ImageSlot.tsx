import { useState } from 'react';
import { ImagePlus } from 'lucide-react';

interface ImageSlotProps {
  src?: string;
  alt: string;
  label: string;
  aspect?: '4/5' | '16/9' | '4/3';
  width: number;
  height: number;
  className?: string;
}

export function ImageSlot({
  src,
  alt,
  label,
  aspect = '4/3',
  width,
  height,
  className = '',
}: ImageSlotProps) {
  const [failed, setFailed] = useState(false);

  const aspectClass =
    aspect === '4/5' ? 'aspect-[4/5]' : aspect === '16/9' ? 'aspect-video' : 'aspect-[4/3]';

  if (src && !failed) {
    return (
      <div className={`overflow-hidden rounded-lg border border-[#D5DCE6] bg-[#F7F9FC] ${aspectClass} ${className}`}>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div
      className={`rounded-lg border border-[#D5DCE6] surface-slot-portrait flex flex-col items-center justify-center p-6 text-center ${aspectClass} ${className}`}
      role="img"
      aria-label={`${label} — Add your photo`}
    >
      <ImagePlus className="w-6 h-6 text-[#1456C8] mb-2" aria-hidden="true" />
      <span className="text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]">
        Add your photo
      </span>
      <span className="text-xs text-[#4A5565] mt-1">{label}</span>
    </div>
  );
}
