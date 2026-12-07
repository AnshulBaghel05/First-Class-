export type CtaLocation = 'hero' | 'sticky' | 'header' | 'footer' | 'section' | 'form';

export interface TrackingParams {
  cta_location?: CtaLocation;
  service?: string;
  network?: string;
  form_id?: string;
  percent?: number;
  job_id?: string;
  source_page?: string;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function getDeviceType(): 'mobile' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop';
  return window.innerWidth < 768 ? 'mobile' : 'desktop';
}

export function trackEvent(eventName: string, params: TrackingParams = {}): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  const payload: Record<string, unknown> = {
    event: eventName,
    page_path: window.location.pathname,
    device: getDeviceType(),
    cta_location: params.cta_location || 'section',
    ...params,
  };
  if (!payload.service) {
    delete payload.service;
  }
  window.dataLayer.push(payload);
}

export function initScrollDepthTracking(): () => void {
  if (typeof window === 'undefined') return () => {};
  const fired = new Set<number>();

  const onScroll = () => {
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const pct = Math.round((window.scrollY / scrollable) * 100);
    if (pct >= 50 && !fired.has(50)) {
      fired.add(50);
      trackEvent('scroll_depth', { percent: 50, cta_location: 'section' });
    }
    if (pct >= 90 && !fired.has(90)) {
      fired.add(90);
      trackEvent('scroll_depth', { percent: 90, cta_location: 'section' });
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  return () => window.removeEventListener('scroll', onScroll);
}
