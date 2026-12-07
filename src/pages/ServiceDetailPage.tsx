import { ArrowRight, Check, MapPin, Star } from 'lucide-react';
import { site, type ServiceItem } from '../data/site';
import { Link } from '../lib/router';
import { CleanLineSlider } from '../components/CleanLineSlider';
import { QuoteForm } from '../components/QuoteForm';
import { SeoHead } from '../components/SeoHead';

export function ServiceDetailPage({ service }: { service: ServiceItem }) {
  const { business, services, areas, gallery, reviews } = site;

  const matchingJobs = gallery.items.filter((item) => item.category === service.category);
  const matchingReviews = reviews.filter((r) => r.serviceCategory === service.category).slice(0, 3);
  const relatedServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  const canonicalPath = `/services/${service.slug}/`;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${business.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${business.siteUrl}/services/` },
      { '@type': 'ListItem', position: 3, name: service.name, item: `${business.siteUrl}${canonicalPath}` },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${service.pageTitle} in ${business.city}`,
    serviceType: service.pageTitle,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: business.name,
      telephone: business.phoneDisplay,
    },
    areaServed: areas.map((a) => ({ '@type': 'City', name: a.name })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <SeoHead
        title={`${service.pageTitle} in ${business.city} | First Class Pressure Washing`}
        description={`${service.pageTitle} in ${business.cityRegion}. ${service.tagline} Starting at ${service.startingPrice}.`}
        canonicalPath={canonicalPath}
        schemas={[breadcrumbSchema, serviceSchema, faqSchema]}
      />

      <section className="bg-[#0B1F3A] text-white py-12 lg:py-16" data-surface="dark">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-4">
            <Link to="/" className="hover:text-[#FFC72C]">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/services/" className="hover:text-[#FFC72C]">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{service.name}</span>
          </nav>

          <h1 className="text-white">
            {service.pageTitle} in {business.city}
          </h1>
          <p className="mt-4 text-white/90 max-w-[65ch] text-base sm:text-lg leading-relaxed">
            {service.intro}
          </p>
        </div>
      </section>

      <div className="clean-line-divider" aria-hidden="true" />

      {/* Filtered before/after sliders */}
      {matchingJobs.length > 0 && (
        <section className="py-12 lg:py-16 bg-white border-b border-[#D5DCE6]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <h2 className="text-[#0B1F3A] mb-6">Before and after: {service.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {matchingJobs.map((pair) => (
                <CleanLineSlider key={pair.id} pair={pair} ctaLocation="section" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main details + inline quote form */}
      <section className="py-14 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="text-[#0B1F3A] mb-4">What we clean</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none p-0 m-0">
                {service.whatWeClean.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 bg-white p-3.5 rounded-lg border border-[#D5DCE6]">
                    <Check className="w-5 h-5 text-[#1456C8] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm sm:text-base text-[#0E1116]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[#0B1F3A] mb-3">How we do it</h2>
              <p className="text-sm font-bold text-[#1456C8] mb-2">Method: {service.methodType}</p>
              <p className="text-[#4A5565] m-0">{service.howWeDoIt}</p>
            </div>

            <div className="bg-white rounded-lg border border-[#D5DCE6] p-6">
              <h2 className="text-[#0B1F3A] mb-2">What affects the price</h2>
              <p className="text-lg font-bold text-[#0B1F3A] tabular-nums mb-2">
                Starting at {service.startingPrice}
              </p>
              <p className="text-[#4A5565] m-0">{service.priceFactors}</p>
            </div>

            <div>
              <h2 className="text-[#0B1F3A] mb-4">Common problems we remove</h2>
              <ul className="space-y-2.5 list-disc pl-5 text-[#4A5565]">
                {service.commonProblems.map((prob) => (
                  <li key={prob}>{prob}</li>
                ))}
              </ul>
            </div>

            {/* Conditional reviews for this service */}
            {matchingReviews.length > 0 && (
              <div>
                <h2 className="text-[#0B1F3A] mb-4">Customer reviews for {service.name}</h2>
                <div className="space-y-4">
                  {matchingReviews.map((rev) => (
                    <article key={rev.id} className="bg-white rounded-lg border border-[#D5DCE6] p-5">
                      <div className="flex items-center gap-1 text-[#1456C8] mb-2">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <p className="text-[#0E1116] mb-2">"{rev.text}"</p>
                      <p className="text-xs text-[#4A5565] m-0">
                        {rev.reviewer} · {rev.platform} · {rev.date}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Service FAQs */}
            <div>
              <h2 className="text-[#0B1F3A] mb-4">{service.name} FAQ</h2>
              <div className="divide-y divide-[#D5DCE6] border-y border-[#D5DCE6] bg-white px-4 rounded-lg">
                {service.faqs.map((item) => (
                  <details key={item.q} className="py-4 group">
                    <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-bold text-[#0B1F3A]">
                      <span>{item.q}</span>
                      <span className="text-[#1456C8] text-xl group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <p className="mt-2 mb-0 text-sm sm:text-base text-[#4A5565]">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Inline quote form */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-[#0B1F3A]">Quote {service.name}</h2>
            <QuoteForm
              formId={`service-${service.slug}-form`}
              defaultSurface={service.chipLabel}
              ctaLocation="form"
              sourcePage={canonicalPath}
            />
          </div>
        </div>
      </section>

      {/* Related services + service areas */}
      <section className="py-12 bg-white border-t border-[#D5DCE6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-[#0B1F3A] mb-3">Related services</h3>
            <ul className="space-y-2 list-none p-0 m-0">
              {relatedServices.map((rel) => (
                <li key={rel.slug}>
                  <Link to={`/services/${rel.slug}/`} className="inline-flex items-center gap-1.5 text-[#1456C8] font-semibold hover:underline">
                    <span>{rel.name}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[#0B1F3A] mb-3">Areas we serve</h3>
            <ul className="space-y-2 list-none p-0 m-0">
              {areas.map((area) => (
                <li key={area.slug}>
                  <Link to={`/service-areas/${area.slug}/`} className="inline-flex items-center gap-1.5 text-[#1456C8] font-semibold hover:underline">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>{service.name} in {area.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
