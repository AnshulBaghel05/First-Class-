import { useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Droplets,
  ExternalLink,
  ImagePlus,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { getFenceTagline, hasAnyVerifiedCredential, site, type GalleryPair } from '../data/site';
import { Link, useRouter } from '../lib/router';
import { trackEvent } from '../lib/tracking';
import { CleanLineSlider } from '../components/CleanLineSlider';
import { ImageSlot } from '../components/ImageSlot';
import { LightboxModal } from '../components/LightboxModal';
import { QuoteForm } from '../components/QuoteForm';
import { SeoHead } from '../components/SeoHead';
import { SocialBand } from '../components/SocialBand';
import { TrustStrip } from '../components/TrustStrip';

export function HomePage() {
  const { navigate } = useRouter();
  const [galleryFilter, setGalleryFilter] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const reviewsTrackRef = useRef<HTMLDivElement | null>(null);

  const { business, verification, owner, services, areas, gallery, reviews, faqs, social } = site;

  const filteredGallery =
    galleryFilter === 'all'
      ? gallery.items.slice(0, 6)
      : gallery.items.filter((item) => item.category === galleryFilter).slice(0, 6);

  const handleHeroQuoteClick = () => {
    if (window.innerWidth >= 1024) {
      const formEl = document.getElementById('hero-quote-form');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const input = formEl.querySelector('input[name="name"]') as HTMLInputElement | null;
        input?.focus();
        return;
      }
    }
    navigate('/quote/');
  };

  const openLightboxForPair = (pair: GalleryPair) => {
    const idx = filteredGallery.findIndex((item) => item.id === pair.id);
    if (idx >= 0) {
      setLightboxIndex(idx);
      trackEvent('gallery_open', {
        cta_location: 'section',
        service: pair.surface,
        job_id: pair.id,
      });
    }
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const scrollReviews = (dir: -1 | 1) => {
    const el = reviewsTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 300, behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title={`Pressure Washing in ${business.city} | First Class Pressure Washing`}
        description={`Driveway, house, deck and roof cleaning in ${business.city}. See real before-and-after jobs and get your free quote online.`}
        canonicalPath="/"
        schemas={[faqSchema]}
      />

      {/* 1. HERO (navy background) */}
      <section className="bg-[#0B1F3A] text-white pt-6 pb-12 lg:pt-12 lg:pb-16" data-surface="dark">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left column: H1, Subhead, CTAs, Trust strip, and Hero Slider */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-3">
                <h1 className="text-white uppercase tracking-tight">
                  Dirt in. First class out.
                </h1>
                <p className="text-base sm:text-lg text-white/90 max-w-[58ch] leading-relaxed">
                  Pressure washing and soft washing for homes and businesses in {business.cityRegion}. Tell us what needs cleaning and get your quote {business.responseTime}.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleHeroQuoteClick}
                  className="min-h-[52px] px-6 py-3 rounded-lg bg-[#FFC72C] text-[#0E1116] font-bold text-base sm:text-lg hover:brightness-95 transition inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Get my free quote</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>

                <a
                  href={business.phoneHref}
                  onClick={() => trackEvent('call_click', { cta_location: 'hero' })}
                  className="min-h-[52px] px-5 py-3 rounded-lg border border-white/40 text-white font-semibold text-base hover:border-[#FFC72C] hover:text-[#FFC72C] transition inline-flex items-center justify-center gap-2 whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#FFC72C]" aria-hidden="true" />
                  <span>Call {business.phoneDisplay}</span>
                </a>
              </div>

              <TrustStrip tone="dark" />

              {/* Hero Before/After Slider */}
              <div className="pt-2">
                <CleanLineSlider
                  pair={gallery.heroPair}
                  priority
                  ctaLocation="hero"
                  className="text-white"
                />
              </div>
            </div>

            {/* Right column (desktop only): Ticket-styled quote card */}
            <div className="hidden lg:block lg:col-span-5">
              <QuoteForm
                formId="hero-quote-form"
                variant="ticket"
                ctaLocation="hero"
                sourcePage="/"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Signature Clean Line divider */}
      <div className="clean-line-divider" aria-hidden="true" />

      {/* 2. SERVICES GRID ("What we wash") */}
      <section className="py-16 lg:py-24 bg-[#F7F9FC]" aria-labelledby="services-heading">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-[68ch] mb-10">
            <h2 id="services-heading" className="text-[#0B1F3A]">
              What we wash
            </h2>
            <p className="mt-2 text-[#4A5565]">
              Every exterior surface gets the right pressure, nozzle, and wash mix—never one setting for everything.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {services.map((srv, idx) => {
              const pair = gallery.items.find((g) => g.category === srv.category);
              const isFeatured = idx === 0;
              return (
                <article
                  key={srv.slug}
                  className={`bg-white rounded-lg border border-[#D5DCE6] overflow-hidden shadow-sm flex flex-col justify-between ${
                    isFeatured ? 'col-span-2 lg:col-span-2' : 'col-span-1'
                  }`}
                >
                  {/* Thumbnail split showing before/after photo */}
                  <div className={`grid grid-cols-2 border-b border-[#D5DCE6] ${isFeatured ? 'h-44 sm:h-52' : 'h-28 sm:h-36'}`}>
                    <div className="surface-slot-dirty relative overflow-hidden flex items-center justify-center text-center border-r-2 border-[#FFC72C]">
                      {pair?.beforeImage ? (
                        <>
                          <img
                            src={pair.beforeImage}
                            alt={`${srv.name} before`}
                            width={360}
                            height={270}
                            loading="lazy"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute bottom-1.5 left-1.5 bg-[#0E1116]/80 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded">
                            Before
                          </span>
                        </>
                      ) : (
                        <span className="p-2 text-[11px] font-semibold uppercase tracking-wide text-white/90">
                          Before · Add photo
                        </span>
                      )}
                    </div>
                    <div className="surface-slot-clean relative overflow-hidden flex items-center justify-center text-center">
                      {pair?.afterImage ? (
                        <>
                          <img
                            src={pair.afterImage}
                            alt={`${srv.name} after`}
                            width={360}
                            height={270}
                            loading="lazy"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute bottom-1.5 right-1.5 bg-[#0B1F3A]/85 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded">
                            After
                          </span>
                        </>
                      ) : (
                        <span className="p-2 text-[11px] font-semibold uppercase tracking-wide text-[#0B1F3A]">
                          After · Add photo
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-[#0B1F3A] m-0">{srv.name}</h3>
                        <span className="text-xs font-semibold text-[#4A5565] tabular-nums">
                          from {srv.startingPrice}
                        </span>
                      </div>
                      <p className="mt-2 text-sm sm:text-base text-[#4A5565] m-0">
                        {getFenceTagline(srv)}
                      </p>
                    </div>

                    <Link
                      to={`/services/${srv.slug}/`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1456C8] hover:underline min-h-[44px]"
                    >
                      <span>See {srv.name}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8">
            <Link
              to="/quote/"
              className="inline-flex items-center justify-center min-h-[52px] px-6 py-3 rounded-lg bg-[#FFC72C] text-[#0E1116] font-bold text-base hover:brightness-95 transition"
            >
              Get my free quote
            </Link>
          </div>
        </div>
      </section>

      {/* 3. BEFORE/AFTER GALLERY PREVIEW ("Real jobs. Real surfaces.") */}
      <section className="py-16 lg:py-24 bg-white border-y border-[#D5DCE6]" aria-labelledby="gallery-preview-heading">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h2 id="gallery-preview-heading" className="text-[#0B1F3A]">
                Real jobs. Real surfaces.
              </h2>
              <p className="mt-2 text-[#4A5565]">
                Drag the Clean Line handle on any job to compare before and after.
              </p>
            </div>
            <Link
              to="/gallery/"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1456C8] hover:underline min-h-[44px]"
            >
              <span>See all {gallery.items.length} jobs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Filter chips */}
          <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter jobs by surface">
            {[
              { id: 'all', label: 'All' },
              ...services.map((s) => ({ id: s.category, label: s.chipLabel })),
            ].map((chip) => {
              const active = galleryFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setGalleryFilter(chip.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-[#F7F9FC] text-[#0E1116] border-[#D5DCE6] hover:border-[#1456C8]'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((pair) => (
              <CleanLineSlider
                key={pair.id}
                pair={pair}
                ctaLocation="section"
                onOpenLightbox={openLightboxForPair}
              />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/gallery/"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-[#1456C8] text-white font-bold text-base hover:brightness-95 transition"
            >
              <span>See all {gallery.items.length} jobs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. HOW WE WASH ("Pressure when it helps. Soft wash when it matters.") */}
      <section className="py-16 lg:py-24 bg-[#F7F9FC]" aria-labelledby="how-we-wash-heading">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-[68ch] mb-10">
            <h2 id="how-we-wash-heading" className="text-[#0B1F3A]">
              Pressure when it helps. Soft wash when it matters.
            </h2>
            <p className="mt-2 text-[#4A5565]">
              High pressure belongs on stone and concrete—never on painted siding or roof shingles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="bg-white rounded-lg border border-[#D5DCE6] p-6 shadow-sm">
              <div className="inline-flex items-center gap-2 text-[#1456C8] font-bold text-sm uppercase tracking-wide mb-2">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>High-Pressure Cleaning</span>
              </div>
              <h3 className="text-[#0B1F3A] m-0">Concrete, brick, and hard surfaces</h3>
              <p className="mt-2 text-[#4A5565] m-0">
                Commercial rotary surface cleaners deliver uniform water pressure to lift deep algae, tire marks, and grime without wand striping.
              </p>
            </div>

            <div className="bg-white rounded-lg border border-[#D5DCE6] p-6 shadow-sm">
              <div className="inline-flex items-center gap-2 text-[#1456C8] font-bold text-sm uppercase tracking-wide mb-2">
                <Droplets className="w-4 h-4" aria-hidden="true" />
                <span>Low-Pressure Soft Wash</span>
              </div>
              <h3 className="text-[#0B1F3A] m-0">Siding, roofs, painted and wood trim</h3>
              <p className="mt-2 text-[#4A5565] m-0">
                Gentle garden-hose pressure paired with targeted cleaning mix neutralizes mildew and black roof streaks without lifting paint or shingles.
              </p>
            </div>
          </div>

          {/* Surface -> Method table */}
          <div className="bg-white rounded-lg border border-[#D5DCE6] overflow-x-auto shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#D5DCE6] bg-[#F7F9FC] text-sm font-bold text-[#0B1F3A]">
                  <th className="py-3.5 px-5">Surface</th>
                  <th className="py-3.5 px-5">Method we use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5DCE6] text-sm sm:text-base">
                {services.map((srv) => (
                  <tr key={srv.slug}>
                    <td className="py-3.5 px-5 font-semibold text-[#0E1116]">{srv.name}</td>
                    <td className="py-3.5 px-5 text-[#4A5565]">{srv.methodType}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {!verification.methodsConfirmed && (
            <p className="mt-3 text-xs text-[#4A5565]">
              {verification.methodsNote}
            </p>
          )}
        </div>
      </section>

      {/* 5. PRICE GUIDE ("What it usually costs") */}
      <section className="py-16 lg:py-24 bg-white border-y border-[#D5DCE6]" aria-labelledby="price-guide-heading">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-[68ch] mb-8">
            <h2 id="price-guide-heading" className="text-[#0B1F3A]">
              What it usually costs
            </h2>
            <p className="mt-2 text-[#4A5565]">
              Straight starting ranges so you know what to expect before you send your details.
            </p>
          </div>

          <div className="bg-white rounded-lg border border-[#D5DCE6] overflow-x-auto shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#D5DCE6] bg-[#F7F9FC] text-sm font-bold text-[#0B1F3A]">
                  <th className="py-3.5 px-5">Service</th>
                  <th className="py-3.5 px-5">Starting at</th>
                  <th className="py-3.5 px-5">What changes the price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5DCE6] text-sm sm:text-base">
                {services.map((srv) => (
                  <tr key={srv.slug}>
                    <td className="py-3.5 px-5 font-semibold text-[#0E1116]">
                      <Link to={`/services/${srv.slug}/`} className="text-[#1456C8] hover:underline">
                        {srv.name}
                      </Link>
                    </td>
                    <td className="py-3.5 px-5 font-bold text-[#0B1F3A] tabular-nums whitespace-nowrap">
                      {srv.startingPrice}
                    </td>
                    <td className="py-3.5 px-5 text-[#4A5565]">{srv.priceFactors}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm font-semibold text-[#4A5565] m-0">
              {business.noSurpriseFeesConfirmed
                ? 'Final price comes from your quote. No surprise fees.'
                : 'Every job is priced after we see the details.'}
            </p>
            <Link
              to="/quote/"
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-lg bg-[#FFC72C] text-[#0E1116] font-bold text-base hover:brightness-95 transition whitespace-nowrap"
            >
              Get my exact price
            </Link>
          </div>
        </div>
      </section>

      {/* 6. REVIEWS ("What neighbors say") - CONDITIONAL: collapses completely if no verified reviews */}
      {reviews.length > 0 && (
        <section className="py-16 lg:py-24 bg-[#F7F9FC]" aria-labelledby="reviews-heading">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <h2 id="reviews-heading" className="text-[#0B1F3A]">
                  What neighbors say
                </h2>
                {verification.googleRating.verified && (
                  <p className="mt-2 text-[#4A5565] font-semibold tabular-nums">
                    {verification.googleRating.rating} stars across {verification.googleRating.count} Google reviews (as of {verification.googleRating.date})
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollReviews(-1)}
                  aria-label="Scroll reviews left"
                  className="md:hidden w-11 h-11 rounded-lg border border-[#D5DCE6] bg-white flex items-center justify-center text-[#0B1F3A]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollReviews(1)}
                  aria-label="Scroll reviews right"
                  className="md:hidden w-11 h-11 rounded-lg border border-[#D5DCE6] bg-white flex items-center justify-center text-[#0B1F3A]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div
              ref={reviewsTrackRef}
              className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-2 md:pb-0"
            >
              {reviews.slice(0, 3).map((rev) => (
                <article
                  key={rev.id}
                  className="min-w-[82%] sm:min-w-[60%] md:min-w-0 snap-start bg-white rounded-lg border border-[#D5DCE6] p-6 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-1 text-[#1456C8] mb-3" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="text-[#0E1116] m-0">"{rev.text}"</p>
                  </div>

                  <div className="pt-3 border-t border-[#D5DCE6] flex items-center justify-between text-xs text-[#4A5565]">
                    <span className="font-bold text-[#0E1116]">{rev.reviewer}</span>
                    <a
                      href={rev.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1456C8] font-semibold hover:underline"
                    >
                      {rev.platform} · {rev.date}
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/reviews/"
                className="inline-flex items-center justify-center min-h-[48px] px-5 py-2.5 rounded-lg bg-[#1456C8] text-white font-bold text-sm hover:brightness-95 transition"
              >
                Read all reviews
              </Link>
              {social.googleReviewUrl && (
                <a
                  href={social.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('review_click', { cta_location: 'section' })}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-5 py-2.5 rounded-lg border border-[#D5DCE6] bg-white text-[#0B1F3A] font-bold text-sm hover:border-[#1456C8]"
                >
                  <span>Leave a review</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 7. CREDENTIALS AND PROMISE STRIP (dark) - CONDITIONAL: collapses completely when 0 verified facts */}
      {hasAnyVerifiedCredential() && (
        <section className="py-12 bg-[#0E1116] text-white" data-surface="dark" aria-label="Credentials">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
              {verification.insured.verified && (
                <div>
                  <div className="inline-flex items-center gap-2 text-[#FFC72C] font-bold text-sm mb-1">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>{verification.insured.label}</span>
                  </div>
                  <p className="text-sm text-white/85 m-0">{verification.insured.coverageDetail}</p>
                  {verification.insured.proofPdfUrl && (
                    <a
                      href={verification.insured.proofPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-1.5 text-xs font-semibold text-[#FFC72C] hover:underline"
                    >
                      Download proof of insurance
                    </a>
                  )}
                </div>
              )}

              {verification.licensed.requiredInState && verification.licensed.verified && (
                <div>
                  <p className="text-sm font-bold text-[#FFC72C] mb-1">Licensed</p>
                  <p className="text-sm text-white/85 m-0 tabular-nums">
                    License #{verification.licensed.licenseNumber}
                  </p>
                </div>
              )}

              {verification.yearsInBusiness.verified && (
                <div>
                  <p className="text-sm font-bold text-[#FFC72C] mb-1">Local Experience</p>
                  <p className="text-sm text-white/85 m-0 tabular-nums">
                    {verification.yearsInBusiness.years} years serving {business.cityRegion}
                  </p>
                </div>
              )}

              {verification.satisfactionGuarantee.verified && (
                <div>
                  <p className="text-sm font-bold text-[#FFC72C] mb-1">Our Promise</p>
                  <p className="text-sm text-white/85 m-0">
                    {verification.satisfactionGuarantee.wording}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 8. HOW IT WORKS ("Three steps") */}
      <section className="py-16 lg:py-24 bg-[#F7F9FC]" aria-labelledby="how-it-works-heading">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-[68ch] mb-10">
            <h2 id="how-it-works-heading" className="text-[#0B1F3A]">
              Three steps
            </h2>
            <p className="mt-2 text-[#4A5565]">
              Fast answers and clear scheduling from quote to rinse.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 list-none p-0 m-0">
            <li className="bg-white rounded-lg border border-[#D5DCE6] p-6 shadow-sm">
              <span className="font-display text-2xl font-bold text-[#1456C8] tabular-nums">01.</span>
              <h3 className="text-[#0B1F3A] mt-2 mb-2">Tell us what needs cleaning</h3>
              <p className="text-sm sm:text-base text-[#4A5565] m-0">
                The form takes under a minute; adding photos helps us price accurately right away.
              </p>
            </li>
            <li className="bg-white rounded-lg border border-[#D5DCE6] p-6 shadow-sm">
              <span className="font-display text-2xl font-bold text-[#1456C8] tabular-nums">02.</span>
              <h3 className="text-[#0B1F3A] mt-2 mb-2">Get your quote {business.responseTime}</h3>
              <p className="text-sm sm:text-base text-[#4A5565] m-0">
                We review your surfaces and send a clear written price by text, call, or email.
              </p>
            </li>
            <li className="bg-white rounded-lg border border-[#D5DCE6] p-6 shadow-sm">
              <span className="font-display text-2xl font-bold text-[#1456C8] tabular-nums">03.</span>
              <h3 className="text-[#0B1F3A] mt-2 mb-2">We show up and wash</h3>
              <p className="text-sm sm:text-base text-[#4A5565] m-0">
                Scheduled {business.schedulingWindow}. We hook up, protect nearby plants, and leave surfaces spotless.
              </p>
            </li>
          </ol>

          {business.noHomeNeededConfirmed && (
            <p className="mt-6 text-sm font-semibold text-[#0B1F3A]">
              You don&apos;t need to be home for most exterior jobs.
            </p>
          )}
        </div>
      </section>

      {/* 9. MEET THE OWNER / CREW (collapses into About teaser if missing) */}
      <section className="py-16 lg:py-20 bg-white border-y border-[#D5DCE6]" aria-labelledby="owner-heading">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {owner.verified ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 max-w-xs">
                <ImageSlot
                  src={owner.ownerPhoto}
                  alt={`${owner.firstName} from ${business.name}`}
                  label="Owner / crew photo (4:5 portrait)"
                  aspect="4/5"
                  width={480}
                  height={600}
                />
              </div>
              <div className="md:col-span-8 space-y-4">
                <h2 id="owner-heading" className="text-[#0B1F3A]">
                  Meet {owner.firstName}
                </h2>
                <ul className="space-y-2 text-base text-[#0E1116] list-none p-0 m-0">
                  <li>Started in {owner.yearStarted}</li>
                  <li>Lives in {owner.hometown}</li>
                  <li>{owner.detail}</li>
                </ul>
                <Link
                  to="/about/"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1456C8] hover:underline min-h-[44px]"
                >
                  <span>Read our story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-[68ch]">
                <h2 id="owner-heading" className="text-[#0B1F3A]">
                  About {business.name}
                </h2>
                <p className="mt-2 text-[#4A5565] m-0">
                  Local exterior cleaning for homeowners and commercial properties in {business.cityRegion}. See how we handle water, plant protection, and surface pressure.
                </p>
              </div>
              <Link
                to="/about/"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-lg border border-[#D5DCE6] bg-[#F7F9FC] text-[#0B1F3A] font-bold text-sm hover:border-[#1456C8] whitespace-nowrap shrink-0"
              >
                <span>More about us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 10. SERVICE AREAS */}
      <section className="py-16 lg:py-24 bg-[#F7F9FC]" aria-labelledby="areas-heading">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h2 id="areas-heading" className="text-[#0B1F3A]">
                Areas we serve
              </h2>
              <p className="text-[#4A5565]">
                Serving {business.cityRegion}. Select a town below for local details and common exterior buildup we treat there.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none p-0 m-0">
                {areas.map((area) => (
                  <li key={area.slug}>
                    <Link
                      to={`/service-areas/${area.slug}/`}
                      className="flex items-center justify-between min-h-[48px] px-4 py-3 rounded-lg bg-white border border-[#D5DCE6] font-semibold text-[#0B1F3A] hover:border-[#1456C8] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#1456C8]" aria-hidden="true" />
                        <span>{area.name}</span>
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#4A5565]" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="text-sm text-[#4A5565] pt-2">
                {business.serviceAreaAskConfirmed
                  ? 'Not on the list? Ask. We may still be able to help.'
                  : '[PLACEHOLDER: confirm out-of-list area inquiries].'}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white rounded-lg border border-[#D5DCE6] overflow-hidden shadow-sm">
                {business.mapImagePath ? (
                  <img
                    src={business.mapImagePath}
                    alt={`Service area map covering ${business.cityRegion}`}
                    width={640}
                    height={360}
                    loading="lazy"
                    className="w-full aspect-video object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : mapLoaded && business.mapEmbedUrl ? (
                  <iframe
                    title={`Service area map for ${business.name}`}
                    src={business.mapEmbedUrl}
                    className="w-full aspect-video border-0"
                    loading="lazy"
                  />
                ) : (
                  <div className="aspect-video surface-slot-clean flex flex-col items-center justify-center p-6 text-center">
                    <ImagePlus className="w-6 h-6 text-[#1456C8] mb-2" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]">
                      Add service area map image
                    </span>
                    <span className="text-xs text-[#4A5565] mt-1">
                      Static 16:9 coverage map for {business.cityRegion}
                    </span>
                    {business.mapEmbedUrl && (
                      <button
                        type="button"
                        onClick={() => setMapLoaded(true)}
                        className="mt-3 min-h-[44px] px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold cursor-pointer"
                      >
                        Load interactive map
                      </button>
                    )}
                  </div>
                )}
                <div className="px-4 py-3 border-t border-[#D5DCE6] flex items-center justify-between text-sm">
                  <span className="text-[#4A5565]">{business.streetAddress}</span>
                  <Link to="/service-areas/" className="font-bold text-[#1456C8] hover:underline whitespace-nowrap">
                    View our service area
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FAQ (6 items with FAQPage schema) */}
      <section className="py-16 lg:py-24 bg-white border-t border-[#D5DCE6]" aria-labelledby="faq-heading">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-[68ch] mb-8">
            <h2 id="faq-heading" className="text-[#0B1F3A]">
              Common questions
            </h2>
          </div>

          <div className="max-w-3xl divide-y divide-[#D5DCE6] border-y border-[#D5DCE6]">
            {faqs.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-bold text-base sm:text-lg text-[#0B1F3A] min-h-[44px]">
                  <span>{item.q}</span>
                  <span className="text-[#1456C8] text-xl font-normal shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-2 mb-1 text-[#4A5565] max-w-[68ch]">{item.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-6">
            <Link to="/faq/" className="text-sm font-bold text-[#1456C8] hover:underline">
              See all frequently asked questions
            </Link>
          </div>
        </div>
      </section>

      {/* 12. FINAL CTA BAND (navy with yellow diagonal) */}
      <div className="clean-line-divider" aria-hidden="true" />
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20" data-surface="dark" aria-labelledby="final-cta-heading">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl space-y-5">
            <h2 id="final-cta-heading" className="text-white">
              Ready for a first-class clean?
            </h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/quote/"
                className="min-h-[52px] px-6 py-3 rounded-lg bg-[#FFC72C] text-[#0E1116] font-bold text-base hover:brightness-95 transition inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Get my free quote</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <a
                href={business.phoneHref}
                onClick={() => trackEvent('call_click', { cta_location: 'section' })}
                className="min-h-[52px] px-5 py-3 rounded-lg border border-white/40 text-white font-semibold text-base hover:border-[#FFC72C] hover:text-[#FFC72C] transition inline-flex items-center justify-center gap-2 whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#FFC72C]" aria-hidden="true" />
                <span>Call {business.phoneDisplay}</span>
              </a>
            </div>
            <p className="text-sm text-white/80 m-0">
              Response time: {business.responseTime}
            </p>

            {/* Collapsed Reviews fallback row inside final CTA when no verified reviews exist yet */}
            {reviews.length === 0 && (
              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-3 text-sm text-white/85">
                <span>Already hired us?</span>
                <a
                  href={social.googleReviewUrl || '#'}
                  target={social.googleReviewUrl ? '_blank' : undefined}
                  rel={social.googleReviewUrl ? 'noopener noreferrer' : undefined}
                  onClick={(e) => {
                    if (!social.googleReviewUrl) e.preventDefault();
                    trackEvent('review_click', { cta_location: 'section' });
                  }}
                  className="font-bold text-[#FFC72C] hover:underline inline-flex items-center gap-1"
                >
                  <span>Be our next review</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                {!social.googleReviewUrl && (
                  <span className="text-xs text-white/60">[PLACEHOLDER: Google review URL]</span>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 13. SOCIAL BAND */}
      <SocialBand />

      <LightboxModal
        items={filteredGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
