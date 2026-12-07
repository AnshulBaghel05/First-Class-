import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImagePlus } from 'lucide-react';
import type { GalleryPair } from '../data/site';
import { trackEvent, type CtaLocation } from '../lib/tracking';

interface CleanLineSliderProps {
  pair: GalleryPair;
  priority?: boolean;
  ctaLocation?: CtaLocation;
  showCaption?: boolean;
  onOpenLightbox?: (pair: GalleryPair) => void;
  className?: string;
}

function SurfacePatternOverlay({ category, clean }: { category: string; clean: boolean }) {
  const stroke = clean ? 'rgba(11, 31, 58, 0.10)' : 'rgba(255, 255, 255, 0.08)';
  if (category === 'house') {
    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
        <defs>
          <pattern id={`siding-${clean ? 'c' : 'd'}`} width="120" height="28" patternUnits="userSpaceOnUse">
            <line x1="0" y1="27" x2="120" y2="27" stroke={stroke} strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#siding-${clean ? 'c' : 'd'})`} />
      </svg>
    );
  }
  if (category === 'deck' || category === 'fence') {
    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
        <defs>
          <pattern id={`wood-${clean ? 'c' : 'd'}`} width="36" height="120" patternUnits="userSpaceOnUse">
            <line x1="35" y1="0" x2="35" y2="120" stroke={stroke} strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#wood-${clean ? 'c' : 'd'})`} />
      </svg>
    );
  }
  if (category === 'roof') {
    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
        <defs>
          <pattern id={`roof-${clean ? 'c' : 'd'}`} width="64" height="32" patternUnits="userSpaceOnUse">
            <path d="M0 16 H64 M32 0 V16 M0 32 H64 M64 16 V32" stroke={stroke} strokeWidth="1.5" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#roof-${clean ? 'c' : 'd'})`} />
      </svg>
    );
  }
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
      <defs>
        <pattern id={`slab-${clean ? 'c' : 'd'}`} width="96" height="96" patternUnits="userSpaceOnUse">
          <path d="M96 0 V96 H0" stroke={stroke} strokeWidth="1.5" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#slab-${clean ? 'c' : 'd'})`} />
    </svg>
  );
}

export function CleanLineSlider({
  pair,
  priority = false,
  ctaLocation = 'section',
  showCaption = true,
  onOpenLightbox,
  className = '',
}: CleanLineSliderProps) {
  const [position, setPosition] = useState(50);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [beforeError, setBeforeError] = useState(false);
  const [afterError, setAfterError] = useState(false);
  const [nudgeActive, setNudgeActive] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const gestureRef = useRef<{ startX: number; startY: number; locked: 'h' | 'v' | null }>({
    startX: 0,
    startY: 0,
    locked: null,
  });

  // One-time hint nudge for hero slider, respecting prefers-reduced-motion
  useEffect(() => {
    if (!priority) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    setNudgeActive(true);
    const timer = window.setTimeout(() => setNudgeActive(false), 1800);
    return () => window.clearTimeout(timer);
  }, [priority]);

  const recordInteraction = useCallback(() => {
    if (!hasInteracted) {
      setHasInteracted(true);
      setNudgeActive(false);
      trackEvent('slider_interact', {
        cta_location: ctaLocation,
        service: pair.surface,
        job_id: pair.id,
      });
    }
  }, [ctaLocation, hasInteracted, pair.id, pair.surface]);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return;
      const rawPct = ((clientX - rect.left) / rect.width) * 100;
      const clamped = Math.max(0, Math.min(100, Math.round(rawPct)));
      setPosition(clamped);
      recordInteraction();
    },
    [recordInteraction]
  );

  // Native non-passive touch listeners so horizontal drag prevents page scroll/swipe
  // while vertical swipes still scroll the page smoothly.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const target = e.target as HTMLElement | null;
      const grabbedHandle = Boolean(target?.closest('[data-slider-handle="true"]'));
      gestureRef.current = {
        startX: touch.clientX,
        startY: touch.clientY,
        locked: grabbedHandle ? 'h' : null,
      };
      if (grabbedHandle) {
        updateFromClientX(touch.clientX);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const dx = Math.abs(touch.clientX - gestureRef.current.startX);
      const dy = Math.abs(touch.clientY - gestureRef.current.startY);

      if (!gestureRef.current.locked && (dx > 6 || dy > 6)) {
        gestureRef.current.locked = dx >= dy ? 'h' : 'v';
      }

      if (gestureRef.current.locked === 'h') {
        if (e.cancelable) e.preventDefault();
        updateFromClientX(touch.clientX);
      }
    };

    const onTouchEnd = () => {
      gestureRef.current.locked = null;
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [updateFromClientX]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || e.pointerType === 'touch') return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draggingRef.current && e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    draggingRef.current = false;
  };

  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPosition(Number(e.target.value));
    recordInteraction();
  };

  const handleRangeKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
      recordInteraction();
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
      recordInteraction();
    }
  };

  // Diagonal Clean Line clip-path with clean 0% and 100% boundary collapse
  const topEdge = position <= 2 ? 0 : position >= 98 ? 100 : Math.min(100, position + 2.5);
  const bottomEdge = position <= 2 ? 0 : position >= 98 ? 100 : Math.max(0, position - 2.5);
  const afterClip = `polygon(${topEdge}% 0%, 100% 0%, 100% 100%, ${bottomEdge}% 100%)`;

  const hasBeforeImg = Boolean(pair.beforeImage) && !beforeError;
  const hasAfterImg = Boolean(pair.afterImage) && !afterError;
  const imgW = priority ? 960 : 720;
  const imgH = priority ? 720 : 540;

  return (
    <figure className={`m-0 ${className}`}>
      <div
        ref={containerRef}
        role="group"
        aria-label={`Before and after: ${pair.surface}, ${pair.town}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full aspect-[4/3] overflow-hidden rounded-lg border border-[#D5DCE6] bg-[#0B1F3A] select-none cursor-ew-resize touch-pan-y shadow-sm"
      >
        {/* BEFORE layer (base) */}
        <div className="absolute inset-0">
          {hasBeforeImg ? (
            <img
              src={pair.beforeImage}
              alt={`${pair.surface} before pressure washing in ${pair.town}`}
              width={imgW}
              height={imgH}
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : 'auto'}
              decoding="async"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              onError={() => setBeforeError(true)}
              className="w-full h-full object-cover object-center pointer-events-none"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full surface-slot-dirty relative flex flex-col items-center justify-center p-4 text-center">
              <SurfacePatternOverlay category={pair.category} clean={false} />
              <div className="relative z-10 flex flex-col items-center gap-1.5 text-white/90">
                <ImagePlus className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide uppercase">Add your photo</span>
                <span className="text-xs text-white/75">{pair.surface} · Before</span>
              </div>
            </div>
          )}
        </div>

        {/* AFTER layer (diagonal Clean Line clip-path) */}
        <div
          className="absolute inset-0 will-change-[clip-path]"
          style={{ clipPath: afterClip }}
        >
          {hasAfterImg ? (
            <img
              src={pair.afterImage}
              alt={`${pair.surface} after pressure washing in ${pair.town}`}
              width={imgW}
              height={imgH}
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : 'auto'}
              decoding="async"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              onError={() => setAfterError(true)}
              className="w-full h-full object-cover object-center pointer-events-none"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full surface-slot-clean relative flex flex-col items-center justify-center p-4 text-center">
              <SurfacePatternOverlay category={pair.category} clean={true} />
              <div className="relative z-10 flex flex-col items-center gap-1.5 text-[#0B1F3A]">
                <ImagePlus className="w-5 h-5 text-[#1456C8]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide uppercase">Add your photo</span>
                <span className="text-xs text-[#4A5565]">{pair.surface} · After</span>
              </div>
            </div>
          )}
        </div>

        {/* Unclipped BEFORE and AFTER labels so both stay readable while dragging */}
        <span
          className={`absolute bottom-3 left-3 z-20 bg-[#0E1116]/85 text-white text-xs font-semibold px-2.5 py-1 rounded pointer-events-none transition-opacity duration-150 ${
            position <= 8 ? 'opacity-50' : 'opacity-100'
          }`}
        >
          Before
        </span>
        <span
          className={`absolute bottom-3 right-3 z-20 bg-[#0B1F3A]/90 text-white text-xs font-semibold px-2.5 py-1 rounded pointer-events-none transition-opacity duration-150 ${
            position >= 92 ? 'opacity-50' : 'opacity-100'
          }`}
        >
          After
        </span>

        {/* Diagonal Clean Line SVG streak */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-20"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1={topEdge}
            y1="0"
            x2={bottomEdge}
            y2="100"
            stroke="#0B1F3A"
            strokeWidth="4"
            strokeOpacity="0.45"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1={topEdge}
            y1="0"
            x2={bottomEdge}
            y2="100"
            stroke="#FFC72C"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Yellow 48px draggable handle clamped within container bounds */}
        <div
          data-slider-handle="true"
          className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-30 touch-none cursor-ew-resize ${
            nudgeActive ? 'animate-slider-nudge' : ''
          }`}
          style={{ left: `clamp(24px, ${position}%, calc(100% - 24px))` }}
          aria-hidden="true"
        >
          <div className="w-12 h-12 rounded-full bg-[#FFC72C] text-[#0E1116] border-2 border-[#0B1F3A] shadow-md flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 -mr-0.5" strokeWidth={2.5} />
            <ChevronRight className="w-4 h-4 -ml-0.5" strokeWidth={2.5} />
          </div>
        </div>

        {/* Accessible keyboard range control */}
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={position}
          onChange={handleRangeChange}
          onKeyDown={handleRangeKeyDown}
          aria-label="Reveal after photo"
          aria-valuetext={`${100 - position}% after, ${position}% before`}
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-40 focus:w-44 focus:bg-white focus:p-1 focus:rounded"
        />

        {onOpenLightbox && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenLightbox(pair);
            }}
            onPointerDown={(e) => e.stopPropagation()}
            className="absolute top-3 right-3 z-30 min-h-[36px] px-2.5 py-1 rounded bg-[#0E1116]/85 text-white text-xs font-semibold hover:bg-[#0E1116] transition-colors cursor-pointer"
          >
            Expand
          </button>
        )}
      </div>

      {showCaption && (
        <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
          <span className="font-semibold text-current">{pair.surface}</span>
          <span className="text-xs opacity-80">{pair.town}</span>
        </figcaption>
      )}
    </figure>
  );
}
