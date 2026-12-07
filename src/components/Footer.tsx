import { ExternalLink, Phone } from 'lucide-react';
import { site } from '../data/site';
import { Link } from '../lib/router';
import { trackEvent } from '../lib/tracking';
import { SocialIconRow } from './SocialIcons';

export function Footer() {
  const { business, verification, social, services, areas } = site;

  return (
    <footer className="bg-[#0B1F3A] text-white border-t border-white/10 pb-20 md:pb-0">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & NAP */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2 font-display text-2xl font-bold text-white">
              <svg width="18" height="22" viewBox="0 0 20 24" fill="none" aria-hidden="true">
                <polygon points="12,0 20,0 8,24 0,24" fill="#FFC72C" />
              </svg>
              <span>FIRST CLASS</span>
            </Link>
            <p className="text-sm text-white/85 font-semibold m-0">{business.name}</p>
            <div className="space-y-1.5 text-sm text-white/80">
              <p className="m-0">
                <a
                  href={business.phoneHref}
                  onClick={() => trackEvent('call_click', { cta_location: 'footer' })}
                  className="inline-flex items-center gap-1.5 text-[#FFC72C] font-semibold hover:underline tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{business.phoneDisplay}</span>
                </a>
              </p>
              <p className="m-0">Serving {business.cityRegion}</p>
              {business.hasPublicAddress ? (
                <p className="m-0">{business.streetAddress}</p>
              ) : (
                <p className="m-0 text-white/65">{business.streetAddress}</p>
              )}
              <p className="m-0">Hours: {business.hours}</p>
            </div>
            <div className="pt-2">
              <SocialIconRow ctaLocation="footer" tone="dark" />
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="text-lg font-bold text-white mb-3">Services</h3>
            <ul className="space-y-2 text-sm text-white/80 list-none p-0 m-0">
              <li>
                <Link to="/services/" className="hover:text-[#FFC72C] transition-colors">
                  All Services
                </Link>
              </li>
              {services.map((srv) => (
                <li key={srv.slug}>
                  <Link to={`/services/${srv.slug}/`} className="hover:text-[#FFC72C] transition-colors">
                    {srv.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div>
            <h3 className="text-lg font-bold text-white mb-3">Service Areas</h3>
            <ul className="space-y-2 text-sm text-white/80 list-none p-0 m-0">
              <li>
                <Link to="/service-areas/" className="hover:text-[#FFC72C] transition-colors">
                  All Areas
                </Link>
              </li>
              {areas.map((area) => (
                <li key={area.slug}>
                  <Link to={`/service-areas/${area.slug}/`} className="hover:text-[#FFC72C] transition-colors">
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company & Policies */}
          <div>
            <h3 className="text-lg font-bold text-white mb-3">Company</h3>
            <ul className="space-y-2 text-sm text-white/80 list-none p-0 m-0">
              <li>
                <Link to="/gallery/" className="hover:text-[#FFC72C] transition-colors">
                  Before & After Gallery
                </Link>
              </li>
              <li>
                <Link to="/reviews/" className="hover:text-[#FFC72C] transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/about/" className="hover:text-[#FFC72C] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/faq/" className="hover:text-[#FFC72C] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/blog/" className="hover:text-[#FFC72C] transition-colors">
                  Guides & Blog
                </Link>
              </li>
              <li>
                <Link to="/quote/" className="text-[#FFC72C] font-semibold hover:underline">
                  Get a Quote
                </Link>
              </li>
            </ul>

            <div className="mt-5 pt-4 border-t border-white/10">
              <a
                href={social.googleReviewUrl || '#'}
                target={social.googleReviewUrl ? '_blank' : undefined}
                rel={social.googleReviewUrl ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (!social.googleReviewUrl) {
                    e.preventDefault();
                  }
                  trackEvent('review_click', { cta_location: 'footer' });
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFC72C] hover:underline"
              >
                <span>Review us on Google</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              {!social.googleReviewUrl && (
                <p className="text-xs text-white/60 mt-1 mb-0">[PLACEHOLDER: Google review link]</p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/70">
          <div className="space-y-1">
            <p className="m-0">
              &copy; {new Date().getFullYear()} {business.name}. All rights reserved.
            </p>
            <p className="m-0">
              {verification.licensed.requiredInState && verification.licensed.verified
                ? `License #${verification.licensed.licenseNumber}`
                : 'License / registration: [PLACEHOLDER: license number if required in state]'}
            </p>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/privacy/" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms/" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
