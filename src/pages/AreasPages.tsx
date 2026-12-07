import { ArrowRight, MapPin, Star } from 'lucide-react';
import { site, type AreaItem } from '../data/site';
import { Link } from '../lib/router';
import { CleanLineSlider } from '../components/CleanLineSlider';
import { QuoteForm } from '../components/QuoteForm';
import { SeoHead } from '../components/SeoHead';

export function AreasHubPage() {
  const { business, areas } = site;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${business.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Service Areas', item: `${business.siteUrl}/service-areas/` },
    ],
  };

  return (
    <>
      <SeoHead
        title={`Service Areas in ${business.cityRegion} | First Class Pressure Washing`}
        description={`Residential and commercial pressure washing across ${business.cityRegion}. Check your town or ask if we reach your road.`}
        canonicalPath="/service-areas/"
        schemas={[breadcrumbSchema]}
      />

      <section className="bg-[#0B1F3A] text-white py-12 lg:py-16" data-surface="dark">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-4">
            <Link to="/" className="hover:text-[#FFC72C]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Service Areas</span>
          </nav>
          <h1 className="text-white">Service areas</h1>
          <p className="mt-3 text-white/90 max-w-[65ch]">
            Serving {business.cityRegion}. Not on the list? Ask. We may still be able to help.
          </p>
        </div>
      </section>

      <div className="clean-line-divider" aria-hidden="true" />

      <section className="py-14 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {areas.map((area) => (
            <article key={area.slug} className="bg-white rounded-lg border border-[#D5DCE6] p-6 shadow-sm flex flex-col justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-[#1456C8] font-bold text-sm mb-2">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{area.state}</span>
                </div>
                <h2 className="text-2xl text-[#0B1F3A] m-0">{area.name}</h2>
                <p className="mt-2 text-[#4A5565] m-0">{area.summary}</p>
              </div>

              <Link
                to={`/service-areas/${area.slug}/`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1456C8] hover:underline min-h-[44px]"
              >
                <span>See {area.name} details</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export function AreaDetailPage({ area }: { area: AreaItem }) {
  const { business, services, gallery, reviews } = site;
  const canonicalPath = `/service-areas/${area.slug}/`;

  const requestedServices = services.filter((s) => area.topServices.includes(s.slug));
  const localJobs = gallery.items.filter((g) => g.town === area.name).slice(0, 3);
  const localJobsFallback = localJobs.length > 0 ? localJobs : gallery.items.slice(0, 2);
  const areaReviews = reviews.filter((r) => r.areaSlug === area.slug);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${business.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Service Areas', item: `${business.siteUrl}/service-areas/` },
      { '@type': 'ListItem', position: 3, name: area.name, item: `${business.siteUrl}${canonicalPath}` },
    ],
  };

  return (
    <>
      <SeoHead
        title={`Pressure Washing in ${area.name} | First Class Pressure Washing`}
        description={`Driveway, house, deck, and roof cleaning in ${area.name}. ${area.summary}`}
        canonicalPath={canonicalPath}
        schemas={[breadcrumbSchema]}
      />

      <section className="bg-[#0B1F3A] text-white py-12 lg:py-16" data-surface="dark">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-4">
            <Link to="/" className="hover:text-[#FFC72C]">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/service-areas/" className="hover:text-[#FFC72C]">Service Areas</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{area.name}</span>
          </nav>

          <h1 className="text-white">Pressure Washing in {area.name}</h1>
          <p className="mt-4 text-white/90 max-w-[68ch] leading-relaxed">
            {area.localCopy}
          </p>
        </div>
      </section>

      <div className="clean-line-divider" aria-hidden="true" />

      <section className="py-14 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="text-[#0B1F3A] mb-4">Services most requested in {area.name}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {requestedServices.map((srv) => (
                  <Link
                    key={srv.slug}
                    to={`/services/${srv.slug}/`}
                    className="bg-white rounded-lg border border-[#D5DCE6] p-4 hover:border-[#1456C8] transition-colors block"
                  >
                    <h3 className="text-[#0B1F3A] m-0">{srv.name}</h3>
                    <p className="mt-1 text-sm text-[#4A5565] m-0">{srv.tagline}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-[#0B1F3A] mb-4">Recent jobs near {area.name}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {localJobsFallback.map((pair) => (
                  <CleanLineSlider key={pair.id} pair={pair} ctaLocation="section" />
                ))}
              </div>
            </div>

            {areaReviews.length > 0 && (
              <div>
                <h2 className="text-[#0B1F3A] mb-4">Reviews from {area.name}</h2>
                <div className="space-y-4">
                  {areaReviews.map((rev) => (
                    <article key={rev.id} className="bg-white rounded-lg border border-[#D5DCE6] p-5">
                      <div className="flex items-center gap-1 text-[#1456C8] mb-2">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <p className="text-[#0E1116] mb-2">"{rev.text}"</p>
                      <p className="text-xs text-[#4A5565] m-0">{rev.reviewer} · {rev.platform}</p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white rounded-lg border border-[#D5DCE6] p-6">
              <h2 className="text-[#0B1F3A] mb-3">Local question</h2>
              <details open className="group">
                <summary className="list-none font-bold text-[#0B1F3A] cursor-pointer">
                  {area.localFaq.q}
                </summary>
                <p className="mt-2 mb-0 text-[#4A5565]">{area.localFaq.a}</p>
              </details>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-[#0B1F3A]">Get a quote in {area.name}</h2>
            <QuoteForm
              formId={`area-${area.slug}-form`}
              ctaLocation="form"
              sourcePage={canonicalPath}
            />
          </div>
        </div>
      </section>
    </>
  );
}
