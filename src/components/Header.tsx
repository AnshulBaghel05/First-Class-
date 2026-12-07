import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { site } from '../data/site';
import { Link, useRouter } from '../lib/router';
import { trackEvent } from '../lib/tracking';
import { SocialNetworkIcon } from './SocialIcons';

const NAV_ITEMS = [
  { label: 'Services', to: '/services/' },
  { label: 'Gallery', to: '/gallery/' },
  { label: 'Reviews', to: '/reviews/' },
  { label: 'Areas', to: '/service-areas/' },
  { label: 'About', to: '/about/' },
];

export function Header() {
  const { pathname, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleQuoteCta = () => {
    if (pathname === '/' && window.innerWidth >= 1024) {
      const heroForm = document.getElementById('hero-quote-form');
      if (heroForm) {
        heroForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const firstInput = heroForm.querySelector('input[name="name"]') as HTMLInputElement | null;
        firstInput?.focus();
        return;
      }
    }
    navigate('/quote/');
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#0B1F3A] text-white border-b border-white/10 transition-all duration-200 ${
        scrolled ? 'h-14 shadow-md' : 'h-16'
      }`}
    >
      <div className="max-w-[1200px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Logo wordmark with yellow Clean Line slash */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:opacity-90"
          aria-label={`${site.business.name} — Home`}
        >
          {site.business.logoSvgPath ? (
            <img
              src={site.business.logoSvgPath}
              alt={site.business.name}
              width={140}
              height={32}
              className="h-8 w-auto"
            />
          ) : (
            <>
              <svg width="20" height="24" viewBox="0 0 20 24" fill="none" aria-hidden="true">
                <polygon points="12,0 20,0 8,24 0,24" fill="#FFC72C" />
              </svg>
              <span>FIRST CLASS</span>
            </>
          )}
        </Link>

        {/* Zone 2: Max 5 single-line nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to));
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-semibold whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  active
                    ? 'text-[#FFC72C] border-[#FFC72C]'
                    : 'text-white/90 border-transparent hover:text-white hover:border-white/50'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Desktop phone + social + CTA; Mobile phone icon + menu */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {site.social.facebook && (
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Facebook"
              onClick={() => trackEvent('social_click', { cta_location: 'header', network: 'facebook' })}
              className="hidden lg:inline-flex items-center justify-center w-9 h-9 rounded-lg text-white/85 hover:text-[#FFC72C] transition-colors"
            >
              <SocialNetworkIcon network="facebook" className="w-4 h-4" />
            </a>
          )}

          <a
            href={site.business.phoneHref}
            onClick={() => trackEvent('call_click', { cta_location: 'header' })}
            aria-label={`Call ${site.business.phoneDisplay}`}
            className="inline-flex md:hidden items-center justify-center w-11 h-11 rounded-lg border border-white/25 text-white hover:border-[#FFC72C] hover:text-[#FFC72C]"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
          </a>

          <a
            href={site.business.phoneHref}
            onClick={() => trackEvent('call_click', { cta_location: 'header' })}
            className="hidden lg:inline-flex items-center gap-1.5 text-sm font-semibold text-white/95 hover:text-[#FFC72C] whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#FFC72C]" aria-hidden="true" />
            <span>{site.business.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={handleQuoteCta}
            className="hidden sm:inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-lg bg-[#FFC72C] text-[#0E1116] text-sm font-bold hover:brightness-95 transition whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get my free quote
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center w-11 h-11 rounded-lg border border-white/25 text-white hover:border-[#FFC72C]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-[#0B1F3A] border-b border-white/15 px-4 py-4 space-y-2 shadow-lg"
        >
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="min-h-[48px] px-3 flex items-center rounded-lg text-base font-semibold text-white hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <button
              type="button"
              onClick={handleQuoteCta}
              className="w-full min-h-[48px] rounded-lg bg-[#FFC72C] text-[#0E1116] font-bold text-base cursor-pointer"
            >
              Get my free quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
