import { site, getActiveSocialLinks } from '../data/site';
import { Link } from '../lib/router';
import { trackEvent } from '../lib/tracking';
import { SocialNetworkIcon } from './SocialIcons';
import { ImagePlus } from 'lucide-react';

export function SocialBand() {
  const socialLinks = getActiveSocialLinks();
  const tiles = site.gallery.items.slice(0, 3);

  return (
    <section className="bg-[#F7F9FC] border-t border-[#D5DCE6] py-16 lg:py-20" aria-labelledby="social-band-heading">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2 id="social-band-heading" className="text-[#0B1F3A]">
              See new jobs as we finish them
            </h2>
            <p className="mt-2 text-[#4A5565] max-w-[60ch]">
              Fresh driveway, siding, and roof cleanings posted directly from our route.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map((item, idx) => (
              <a
                key={item.network}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('social_click', { cta_location: 'section', network: item.network })}
                className={`inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                  idx === 0
                    ? 'bg-[#1456C8] text-white hover:brightness-95'
                    : 'bg-white text-[#0B1F3A] border border-[#D5DCE6] hover:border-[#1456C8]'
                }`}
              >
                <SocialNetworkIcon network={item.network} className="w-4 h-4" />
                <span>{item.network === 'facebook' ? 'Follow on Facebook' : item.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {tiles.map((tile) => (
            <Link
              key={tile.id}
              to="/gallery/"
              className="group block rounded-lg overflow-hidden border border-[#D5DCE6] bg-white shadow-sm"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                {tile.afterImage ? (
                  <img
                    src={tile.afterImage}
                    alt={`${tile.surface} before and after pressure washing in ${tile.town}`}
                    width={400}
                    height={300}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full surface-slot-clean flex flex-col items-center justify-center p-4 text-center">
                    <ImagePlus className="w-5 h-5 text-[#1456C8] mb-1.5" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]">
                      Add your photo
                    </span>
                    <span className="text-xs text-[#4A5565] mt-0.5">{tile.surface}</span>
                  </div>
                )}
              </div>
              <div className="px-4 py-3 flex items-center justify-between text-sm">
                <span className="font-semibold text-[#0E1116]">{tile.surface}</span>
                <span className="text-xs text-[#4A5565]">{tile.town}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
