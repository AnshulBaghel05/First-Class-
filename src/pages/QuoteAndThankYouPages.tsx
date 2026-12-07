import { useEffect, useState } from 'react';
import { MessageSquare, Phone, Star } from 'lucide-react';
import { site } from '../data/site';
import { Link, useRouter } from '../lib/router';
import { trackEvent } from '../lib/tracking';
import { CleanLineSlider } from '../components/CleanLineSlider';
import { QuoteForm } from '../components/QuoteForm';
import { SeoHead } from '../components/SeoHead';
import { SocialNetworkIcon } from '../components/SocialIcons';
import { TrustStrip } from '../components/TrustStrip';

export function QuotePage() {
  const { business, reviews } = site;
  const heading = business.freeEstimatesConfirmed ? 'Get your free quote' : 'Request your quote';

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${business.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Quote', item: `${business.siteUrl}/quote/` },
    ],
  };

  return (
    <>
      <SeoHead
        title={`Free Pressure Washing Quote in ${business.city} | First Class`}
        description={`Request a fast pressure washing or soft washing quote in ${business.cityRegion}. Reply ${business.responseTime}.`}
        canonicalPath="/quote/"
        schemas={[breadcrumbSchema]}
      />

      <section className="bg-[#0B1F3A] text-white py-10 lg:py-14" data-surface="dark">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-3">
            <Link to="/" className="hover:text-[#FFC72C]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Quote</span>
          </nav>
          <h1 className="text-white">{heading}</h1>
          <p className="mt-2 text-white/90 max-w-[60ch]">
            Tell us what needs cleaning and get your quote {business.responseTime}.
          </p>
        </div>
      </section>

      <div className="clean-line-divider" aria-hidden="true" />

      <section className="py-12 lg:py-16 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Quote form */}
          <div className="lg:col-span-7">
            <QuoteForm
              formId="quote-page-form"
              variant="standard"
              ctaLocation="form"
              sourcePage="/quote/"
            />
          </div>

          {/* Right (desktop) / below (mobile): What happens next + Call/Text + Trust strip + 2 reviews */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-lg border border-[#D5DCE6] p-6 space-y-4">
              <h2 className="text-2xl text-[#0B1F3A] m-0">What happens next</h2>
              <ol className="space-y-3 list-decimal pl-5 text-sm sm:text-base text-[#4A5565] m-0">
                <li>We review your surfaces and ZIP code (plus any photos you add).</li>
                <li>We send your quote {business.responseTime}.</li>
                <li>You pick a day {business.schedulingWindow}—no pressure.</li>
              </ol>

              <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <a
                  href={business.phoneHref}
                  onClick={() => trackEvent('call_click', { cta_location: 'section' })}
                  className="min-h-[48px] px-4 py-2.5 rounded-lg bg-[#0B1F3A] text-white font-bold text-sm inline-flex items-center justify-center gap-2 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#FFC72C]" aria-hidden="true" />
                  <span>Call {business.phoneDisplay}</span>
                </a>

                {business.smsOffered && (
                  <a
                    href={business.smsHref}
                    onClick={() => trackEvent('text_click', { cta_location: 'section' })}
                    className="min-h-[48px] px-4 py-2.5 rounded-lg border border-[#D5DCE6] bg-[#F7F9FC] text-[#0B1F3A] font-bold text-sm inline-flex items-center justify-center gap-2 tabular-nums"
                  >
                    <MessageSquare className="w-4 h-4 text-[#1456C8]" aria-hidden="true" />
                    <span>Text {business.smsDisplay}</span>
                  </a>
                )}
              </div>

              <div className="pt-2 border-t border-[#D5DCE6]">
                <TrustStrip tone="light" />
              </div>
            </div>

            {reviews.length > 0 && (
              <div className="space-y-3">
                {reviews.slice(0, 2).map((rev) => (
                  <article key={rev.id} className="bg-white rounded-lg border border-[#D5DCE6] p-5">
                    <div className="flex items-center gap-1 text-[#1456C8] mb-2">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="text-sm text-[#0E1116] mb-2">"{rev.text}"</p>
                    <p className="text-xs text-[#4A5565] m-0">
                      {rev.reviewer} · {rev.platform}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}

interface StoredSubmission {
  firstName: string;
  surfaces: string[];
  zip: string;
  outOfArea: boolean;
  formId: string;
  sourcePage: string;
}

export function ThankYouPage() {
  const { search } = useRouter();
  const [submission, setSubmission] = useState<StoredSubmission | null>(null);
  const { business, gallery, social } = site;

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem('fc_last_quote');
      if (raw) {
        setSubmission(JSON.parse(raw) as StoredSubmission);
      }
    } catch {
      // Ignore storage access failures
    }

    const params = new URLSearchParams(search);
    const formId = params.get('form_id');
    const sourcePage = params.get('source');

    // Fire quote_submit on thank-you arrival if navigated directly with form_id (avoid double-fire in same page load)
    if (formId) {
      const markerKey = `fc_tracked_${formId}_${sourcePage || ''}`;
      if (!window.sessionStorage.getItem(markerKey)) {
        window.sessionStorage.setItem(markerKey, '1');
        trackEvent('quote_submit', {
          cta_location: 'form',
          form_id: formId,
          source_page: sourcePage || undefined,
        });
      }
    }
  }, [search]);

  const firstName = submission?.firstName || 'neighbor';

  return (
    <>
      <SeoHead
        title={`Thank You | ${business.name}`}
        description="Your exterior cleaning quote request has been received."
        canonicalPath="/thank-you/"
      />

      <section className="bg-[#0B1F3A] text-white py-14 lg:py-20" data-surface="dark">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 max-w-3xl space-y-5">
          <h1 className="text-white">Got it, {firstName}.</h1>
          <p className="text-lg text-white/90 m-0">
            We&apos;ll {business.replyMethod} {business.responseTime}. If it&apos;s urgent, call{' '}
            <a
              href={business.phoneHref}
              onClick={() => trackEvent('call_click', { cta_location: 'section' })}
              className="text-[#FFC72C] font-bold hover:underline tabular-nums"
            >
              {business.phoneDisplay}
            </a>
            .
          </p>

          {submission?.outOfArea && (
            <div className="p-4 rounded-lg bg-white/10 border border-[#FFC72C]/60 text-sm text-white">
              ZIP code {submission.zip} is outside our standard town list—we&apos;ll check if we can reach you and let you know right away.
            </div>
          )}

          {business.smsOffered && (
            <div className="p-4 rounded-lg bg-white/10 border border-white/20 text-sm text-white/90">
              Photos help us quote faster: text them to{' '}
              <a
                href={business.smsHref}
                onClick={() => trackEvent('text_click', { cta_location: 'section' })}
                className="text-[#FFC72C] font-bold hover:underline tabular-nums"
              >
                {business.smsDisplay}
              </a>
              .
            </div>
          )}

          {social.facebook && (
            <div className="pt-2">
              <a
                href={social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('social_click', { cta_location: 'section', network: 'facebook' })}
                className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-lg bg-[#1456C8] text-white font-bold text-sm hover:brightness-95"
              >
                <SocialNetworkIcon network="facebook" className="w-4 h-4" />
                <span>Follow us on Facebook</span>
              </a>
            </div>
          )}
        </div>
      </section>

      <div className="clean-line-divider" aria-hidden="true" />

      <section className="py-14 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h2 className="text-[#0B1F3A] mb-6">Meanwhile: see recent jobs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gallery.items.slice(0, 3).map((pair) => (
              <CleanLineSlider key={pair.id} pair={pair} ctaLocation="section" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
