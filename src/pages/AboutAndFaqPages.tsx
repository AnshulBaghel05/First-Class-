import { ShieldCheck } from 'lucide-react';
import { site } from '../data/site';
import { Link } from '../lib/router';
import { ImageSlot } from '../components/ImageSlot';
import { SeoHead } from '../components/SeoHead';

export function AboutPage() {
  const { business, owner, verification } = site;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${business.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'About', item: `${business.siteUrl}/about/` },
    ],
  };

  return (
    <>
      <SeoHead
        title={`About ${business.name} | Exterior Cleaning`}
        description={`Meet the crew behind ${business.name} serving ${business.cityRegion}. Equipment, surface safety, and water-use standards.`}
        canonicalPath="/about/"
        schemas={[breadcrumbSchema]}
      />

      <section className="bg-[#0B1F3A] text-white py-12 lg:py-16" data-surface="dark">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-4">
            <Link to="/" className="hover:text-[#FFC72C]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">About</span>
          </nav>
          <h1 className="text-white">About {business.name}</h1>
          <p className="mt-3 text-white/90 max-w-[65ch]">
            Straightforward exterior cleaning for homes and commercial properties across {business.cityRegion}.
          </p>
        </div>
      </section>

      <div className="clean-line-divider" aria-hidden="true" />

      <section className="py-14 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-4">
              <ImageSlot
                src={owner.ownerPhoto}
                alt={`${owner.firstName} from ${business.name}`}
                label="Owner / crew photo (4:5 portrait)"
                aspect="4/5"
                width={480}
                height={600}
              />
            </div>

            <div className="md:col-span-8 space-y-6">
              <div className="bg-white rounded-lg border border-[#D5DCE6] p-6 space-y-3">
                <h2 className="text-[#0B1F3A] m-0">Our story</h2>
                <p className="text-[#4A5565] m-0">{owner.story}</p>
                {owner.verified ? (
                  <ul className="pt-2 space-y-1 text-sm text-[#0E1116] list-disc pl-5">
                    <li>Owner: {owner.firstName}</li>
                    <li>Started in {owner.yearStarted}</li>
                    <li>Based in {owner.hometown}</li>
                    <li>{owner.detail}</li>
                  </ul>
                ) : (
                  <p className="text-xs text-[#4A5565] m-0">
                    Owner profile fields: {owner.firstName} · {owner.yearStarted} · {owner.hometown}
                  </p>
                )}
              </div>

              <div className="bg-white rounded-lg border border-[#D5DCE6] p-6 space-y-3">
                <h2 className="text-[#0B1F3A] m-0">Equipment, safety &amp; water use</h2>
                <p className="text-[#4A5565] m-0">{owner.equipmentNote}</p>
              </div>

              <div className="bg-white rounded-lg border border-[#D5DCE6] p-6 space-y-2">
                <div className="inline-flex items-center gap-2 text-[#1456C8] font-bold text-sm">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Insurance &amp; licensing</span>
                </div>
                {verification.insured.verified ? (
                  <p className="text-[#0E1116] m-0">
                    {verification.insured.label} — {verification.insured.coverageDetail}
                  </p>
                ) : (
                  <p className="text-[#4A5565] m-0">
                    Insurance coverage details: {verification.insured.coverageDetail}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* 16:9 Truck & Equipment slot */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <ImageSlot
                src={owner.truckPhoto}
                alt={`${business.name} truck and pressure washing rig`}
                label="Truck & equipment rig (16:9)"
                aspect="16/9"
                width={960}
                height={540}
              />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-[#0B1F3A]">Ready to get a quote?</h2>
              <p className="text-[#4A5565]">
                Tell us which surfaces need cleaning and we will reply {business.responseTime}.
              </p>
              <Link
                to="/quote/"
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-lg bg-[#FFC72C] text-[#0E1116] font-bold text-base hover:brightness-95"
              >
                Get my free quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function FaqPage() {
  const { business, faqs, services } = site;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${business.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'FAQ', item: `${business.siteUrl}/faq/` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <>
      <SeoHead
        title={`Frequently Asked Questions | ${business.shortName} Pressure Washing`}
        description={`Answers on soft washing, pricing, turnaround time, and insurance from ${business.name}.`}
        canonicalPath="/faq/"
        schemas={[breadcrumbSchema, faqSchema]}
      />

      <section className="bg-[#0B1F3A] text-white py-12 lg:py-16" data-surface="dark">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-4">
            <Link to="/" className="hover:text-[#FFC72C]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">FAQ</span>
          </nav>
          <h1 className="text-white">Frequently asked questions</h1>
        </div>
      </section>

      <div className="clean-line-divider" aria-hidden="true" />

      <section className="py-14 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 max-w-3xl space-y-10">
          <div className="bg-white rounded-lg border border-[#D5DCE6] divide-y divide-[#D5DCE6] px-6">
            {faqs.map((item) => (
              <details key={item.q} className="py-5 group">
                <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-bold text-lg text-[#0B1F3A]">
                  <span>{item.q}</span>
                  <span className="text-[#1456C8] text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-2.5 mb-0 text-[#4A5565]">{item.a}</p>
              </details>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="text-[#0B1F3A]">Surface-specific questions</h2>
            {services.map((srv) => (
              <div key={srv.slug} className="bg-white rounded-lg border border-[#D5DCE6] p-5">
                <h3 className="text-[#0B1F3A] mb-3">{srv.name}</h3>
                <div className="divide-y divide-[#D5DCE6]">
                  {srv.faqs.map((f) => (
                    <details key={f.q} className="py-3 group">
                      <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-semibold text-[#0E1116]">
                        <span>{f.q}</span>
                        <span className="text-[#1456C8] group-open:rotate-45 transition-transform">+</span>
                      </summary>
                      <p className="mt-2 mb-0 text-sm text-[#4A5565]">{f.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
