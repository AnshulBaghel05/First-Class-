import { ExternalLink, Star } from 'lucide-react';
import { site } from '../data/site';
import { Link } from '../lib/router';
import { trackEvent } from '../lib/tracking';
import { SeoHead } from '../components/SeoHead';

export function ReviewsPage() {
  const { business, verification, reviews, social } = site;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${business.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Reviews', item: `${business.siteUrl}/reviews/` },
    ],
  };

  return (
    <>
      <SeoHead
        title={`Customer Reviews in ${business.city} | First Class Pressure Washing`}
        description={`Read verified homeowner and business reviews for ${business.name} in ${business.cityRegion}.`}
        canonicalPath="/reviews/"
        schemas={[breadcrumbSchema]}
      />

      <section className="bg-[#0B1F3A] text-white py-12 lg:py-16" data-surface="dark">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-4">
            <Link to="/" className="hover:text-[#FFC72C]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Reviews</span>
          </nav>
          <h1 className="text-white">Customer reviews</h1>
          {verification.googleRating.verified && (
            <p className="mt-3 text-[#FFC72C] font-bold text-lg tabular-nums">
              {verification.googleRating.rating} stars across {verification.googleRating.count} Google reviews (as of {verification.googleRating.date})
            </p>
          )}
        </div>
      </section>

      <div className="clean-line-divider" aria-hidden="true" />

      <section className="py-14 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <p className="text-[#4A5565] m-0">
              Every review listed here links to its original platform source.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={social.googleReviewUrl || '#'}
                target={social.googleReviewUrl ? '_blank' : undefined}
                rel={social.googleReviewUrl ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (!social.googleReviewUrl) e.preventDefault();
                  trackEvent('review_click', { cta_location: 'section' });
                }}
                className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-lg bg-[#FFC72C] text-[#0E1116] font-bold text-sm hover:brightness-95"
              >
                <span>Leave a review on Google</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              {social.googleBusinessProfile && (
                <a
                  href={social.googleBusinessProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-lg border border-[#D5DCE6] bg-white text-[#0B1F3A] font-bold text-sm hover:border-[#1456C8]"
                >
                  <span>View Google reviews page</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((rev) => (
                <article key={rev.id} className="bg-white rounded-lg border border-[#D5DCE6] p-6 shadow-sm flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-1 text-[#1456C8] mb-3">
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
          ) : (
            <div className="bg-white rounded-lg border border-[#D5DCE6] p-8 max-w-2xl">
              <h2 className="text-[#0B1F3A] mb-2">Verified reviews coming soon</h2>
              <p className="text-[#4A5565] mb-4">
                We only publish real, verified customer reviews with source links. Check back as new jobs wrap up, or share your experience if we have washed your property.
              </p>
              <Link
                to="/gallery/"
                className="inline-flex items-center justify-center min-h-[48px] px-5 py-2.5 rounded-lg bg-[#1456C8] text-white font-bold text-sm"
              >
                See before-and-after results
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
