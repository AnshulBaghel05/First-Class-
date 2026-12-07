import { useEffect, useState } from 'react';
import { MessageSquare, Phone } from 'lucide-react';
import { site } from '../data/site';
import { useRouter } from '../lib/router';
import { trackEvent } from '../lib/tracking';

export function StickyMobileBar() {
  const { navigate, pathname } = useRouter();
  const [hiddenByKeyboard, setHiddenByKeyboard] = useState(false);

  useEffect(() => {
    const isFormEl = (el: EventTarget | null) => {
      if (!(el instanceof HTMLElement)) return false;
      const tag = el.tagName;
      if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
      if (tag === 'INPUT') {
        const type = (el as HTMLInputElement).type;
        return !['checkbox', 'radio', 'range', 'file', 'submit', 'button'].includes(type);
      }
      return false;
    };

    const onFocusIn = (e: FocusEvent) => {
      if (isFormEl(e.target)) {
        setHiddenByKeyboard(true);
      }
    };

    const onFocusOut = () => {
      window.setTimeout(() => {
        if (!isFormEl(document.activeElement)) {
          setHiddenByKeyboard(false);
        }
      }, 120);
    };

    const vv = window.visualViewport;
    const baseHeight = window.innerHeight;
    const onResize = () => {
      if (!vv) return;
      if (baseHeight - vv.height > 150) {
        setHiddenByKeyboard(true);
      } else if (!isFormEl(document.activeElement)) {
        setHiddenByKeyboard(false);
      }
    };

    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    vv?.addEventListener('resize', onResize);

    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
      vv?.removeEventListener('resize', onResize);
    };
  }, []);

  if (hiddenByKeyboard || pathname === '/thank-you/') {
    return null;
  }

  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0B1F3A] border-t border-white/15 px-3 py-2 shadow-lg"
      style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
      role="region"
      aria-label="Quick contact bar"
    >
      <div className="flex items-center gap-2 max-w-[480px] mx-auto h-12">
        <a
          href={site.business.phoneHref}
          onClick={() => trackEvent('call_click', { cta_location: 'sticky' })}
          className="flex-1 h-12 inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/35 text-white text-sm font-semibold whitespace-nowrap shrink-0"
        >
          <Phone className="w-4 h-4 text-[#FFC72C]" aria-hidden="true" />
          <span>Call</span>
        </a>

        <button
          type="button"
          onClick={() => navigate('/quote/')}
          className="flex-[1.6] h-12 inline-flex items-center justify-center rounded-lg bg-[#FFC72C] text-[#0E1116] text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
        >
          Get quote
        </button>

        {site.business.smsOffered && (
          <a
            href={site.business.smsHref}
            onClick={() => trackEvent('text_click', { cta_location: 'sticky' })}
            className="flex-1 h-12 inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/35 text-white text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <MessageSquare className="w-4 h-4 text-[#FFC72C]" aria-hidden="true" />
            <span>Text</span>
          </a>
        )}
      </div>
    </div>
  );
}
