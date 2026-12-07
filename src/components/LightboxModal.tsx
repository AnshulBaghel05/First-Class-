import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPair } from '../data/site';
import { CleanLineSlider } from './CleanLineSlider';

interface LightboxModalProps {
  items: GalleryPair[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({ items, activeIndex, onClose, onChangeIndex }: LightboxModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (activeIndex !== null) {
      triggerRef.current = document.activeElement as HTMLElement | null;
      closeBtnRef.current?.focus();
    } else if (triggerRef.current) {
      triggerRef.current.focus();
      triggerRef.current = null;
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const pair = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Before and after lightbox: ${pair.surface} in ${pair.town}`}
      className="fixed inset-0 z-50 bg-[#0E1116]/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#0B1F3A] text-white rounded-lg border border-white/15 p-4 sm:p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white m-0">{pair.surface}</h2>
            <p className="text-sm text-white/75 m-0">
              {pair.town}
              {pair.note ? ` · ${pair.note}` : ''}
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="w-11 h-11 rounded-lg border border-white/25 text-white flex items-center justify-center hover:border-[#FFC72C] hover:text-[#FFC72C] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <CleanLineSlider pair={pair} showCaption={false} ctaLocation="section" />

        <div className="mt-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-white/25 text-sm font-semibold text-white hover:border-[#FFC72C] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <span className="text-xs text-white/75 tabular-nums">
            {activeIndex + 1} / {items.length}
          </span>

          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-white/25 text-sm font-semibold text-white hover:border-[#FFC72C] cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
