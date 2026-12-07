import React, { useState } from 'react';
import { site, type GalleryPair } from '../data/site';
import { Link } from '../lib/router';
import { trackEvent } from '../lib/tracking';
import { CleanLineSlider } from '../components/CleanLineSlider';
import { LightboxModal } from '../components/LightboxModal';
import { SeoHead } from '../components/SeoHead';
import { SocialBand } from '../components/SocialBand';

export function GalleryPage() {
  const [filter, setFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { business, services, gallery, verification } = site;

  const filtered =
    filter === 'all'
      ? gallery.items
      : gallery.items.filter((item) => item.category === filter);

  const openLightbox = (pair: GalleryPair) => {
    const idx = filtered.findIndex((i) => i.id === pair.id);
    if (idx >= 0) {
      setLightboxIndex(idx);
      trackEvent('gallery_open', {
        cta_location: 'section',
        service: pair.surface,
        job_id: pair.id,
      });
    }
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${business.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Gallery', item: `${business.siteUrl}/gallery/` },
    ],
  };

  return (
    <>
      <SeoHead
        title="Before and After Pressure Washing Photos | First Class"
        description={`Browse real driveway, house, deck, fence, roof, and commercial pressure washing before-and-after photos in ${business.cityRegion}.`}
        canonicalPath="/gallery/"
        schemas={[breadcrumbSchema]}
      />

      <section className="bg-[#0B1F3A] text-white py-12 lg:py-16" data-surface="dark">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-4">
            <Link to="/" className="hover:text-[#FFC72C]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Gallery</span>
          </nav>
          <h1 className="text-white">Before and after</h1>
          <p className="mt-3 text-white/90 max-w-[65ch]">
            Drag any Clean Line divider to compare surfaces before and after washing.
          </p>
          {verification.galleryPermissionConfirmed && (
            <p className="mt-2 text-xs text-white/75">
              Photos are from real jobs, shared with permission.
            </p>
          )}
        </div>
      </section>

      <div className="clean-line-divider" aria-hidden="true" />

      <section className="py-12 lg:py-16 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter gallery by surface">
            {[
              { id: 'all', label: 'All' },
              ...services.map((s) => ({ id: s.category, label: s.chipLabel })),
            ].map((chip) => {
              const active = filter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(chip.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-white text-[#0E1116] border-[#D5DCE6] hover:border-[#1456C8]'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((pair, idx) => (
              <React.Fragment key={pair.id}>
                <div className="bg-white rounded-lg border border-[#D5DCE6] p-4 shadow-sm">
                  <CleanLineSlider
                    pair={pair}
                    ctaLocation="section"
                    onOpenLightbox={openLightbox}
                  />
                  {pair.note && (
                    <p className="mt-1.5 text-xs text-[#4A5565] m-0">{pair.note}</p>
                  )}
                </div>

                {/* CTA after every 6 cards */}
                {(idx + 1) % 6 === 0 && (
                  <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-[#0B1F3A] text-white rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="font-display text-2xl font-bold text-white m-0">
                        Want this result?
                      </p>
                      <p className="text-sm text-white/80 m-0">
                        Tell us what needs cleaning and get your quote {business.responseTime}.
                      </p>
                    </div>
                    <Link
                      to="/quote/"
                      className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-lg bg-[#FFC72C] text-[#0E1116] font-bold text-base hover:brightness-95 whitespace-nowrap shrink-0"
                    >
                      Get my free quote
                    </Link>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      <SocialBand />

      <LightboxModal
        items={filtered}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
