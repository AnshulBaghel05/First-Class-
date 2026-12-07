import { ArrowRight } from 'lucide-react';
import { getFenceTagline, site } from '../data/site';
import { Link } from '../lib/router';
import { QuoteForm } from '../components/QuoteForm';
import { SeoHead } from '../components/SeoHead';

export function ServicesHubPage() {
  const { business, services } = site;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${business.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${business.siteUrl}/services/` },
    ],
  };

  return (
    <>
      <SeoHead
        title={`Pressure Washing Services in ${business.city} | First Class`}
        description={`Explore driveway, house, deck, fence, roof soft washing, and commercial cleaning services in ${business.cityRegion}.`}
        canonicalPath="/services/"
        schemas={[breadcrumbSchema]}
      />

      <section className="bg-[#0B1F3A] text-white py-12 lg:py-16" data-surface="dark">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-4">
            <Link to="/" className="hover:text-[#FFC72C]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Services</span>
          </nav>
          <h1 className="text-white">Pressure Washing Services in {business.city}</h1>
          <p className="mt-3 text-white/90 max-w-[65ch]">
            Select a surface below to see how we clean it safely, what affects pricing, and real before-and-after job slots.
          </p>
        </div>
      </section>

      <div className="clean-line-divider" aria-hidden="true" />

      <section className="py-14 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv) => (
            <article
              key={srv.slug}
              className="bg-white rounded-lg border border-[#D5DCE6] p-6 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-2xl text-[#0B1F3A] m-0">{srv.name}</h2>
                  <span className="text-xs font-bold text-[#4A5565] tabular-nums">
                    from {srv.startingPrice}
                  </span>
                </div>
                <p className="mt-2 text-[#4A5565]">{getFenceTagline(srv)}</p>
                <p className="mt-3 text-xs font-semibold text-[#1456C8]">
                  Method: {srv.methodType}
                </p>
              </div>
              <Link
                to={`/services/${srv.slug}/`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1456C8] hover:underline min-h-[44px]"
              >
                <span>See {srv.name}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white border-t border-[#D5DCE6]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="text-[#0B1F3A] mb-6">Request your quote</h2>
          <QuoteForm formId="services-hub-form" ctaLocation="section" sourcePage="/services/" />
        </div>
      </section>
    </>
  );
}
