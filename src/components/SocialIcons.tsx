import React from 'react';
import { site, getActiveSocialLinks } from '../data/site';
import { trackEvent, type CtaLocation } from '../lib/tracking';

export function SocialNetworkIcon({ network, className = 'w-5 h-5' }: { network: string; className?: string }) {
  switch (network) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5H16.5V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.5v3h2.6V21h3.4Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'google':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4c-.2 1.2-.9 2.3-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3ZM12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.9-1.8-5.7-4.2H3v2.6C4.7 19.8 8.1 22 12 22ZM6.3 13.9c-.2-.6-.3-1.2-.3-1.9s.1-1.3.3-1.9V7.5H3A9.9 9.9 0 0 0 2 12c0 1.6.4 3.1 1 4.5l3.3-2.6ZM12 5.9c1.5 0 2.8.5 3.8 1.5l2.8-2.8C17 3 14.7 2 12 2 8.1 2 4.7 4.2 3 7.5l3.3 2.6C7.1 7.7 9.4 5.9 12 5.9Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
  }
}

export function SocialIconRow({
  ctaLocation,
  tone = 'dark',
}: {
  ctaLocation: CtaLocation;
  tone?: 'dark' | 'light';
}) {
  const links = getActiveSocialLinks();
  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {links.map((item) => (
        <a
          key={item.network}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${site.business.name} on ${item.label}`}
          onClick={() => trackEvent('social_click', { cta_location: ctaLocation, network: item.network })}
          className={`inline-flex items-center justify-center w-11 h-11 rounded-lg border transition-colors ${
            tone === 'dark'
              ? 'border-white/20 text-white hover:border-[#FFC72C] hover:text-[#FFC72C]'
              : 'border-[#D5DCE6] text-[#0B1F3A] hover:border-[#1456C8] hover:text-[#1456C8]'
          }`}
        >
          <SocialNetworkIcon network={item.network} className="w-5 h-5" />
        </a>
      ))}
    </div>
  );
}
