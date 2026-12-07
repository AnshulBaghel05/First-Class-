import { site } from '../data/site';
import { Link } from '../lib/router';
import { SeoHead } from '../components/SeoHead';

export function PrivacyPage() {
  const { business } = site;
  return (
    <>
      <SeoHead
        title={`Privacy Policy | ${business.name}`}
        description={`Privacy policy for quote requests and contact details submitted to ${business.name}.`}
        canonicalPath="/privacy/"
      />
      <section className="py-14 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 bg-white rounded-lg border border-[#D5DCE6] p-6 sm:p-10 space-y-4">
          <h1 className="text-[#0B1F3A]">Privacy Policy</h1>
          <p className="text-xs font-semibold text-[#4A5565]">
            [PLACEHOLDER: legal review — have local counsel confirm terms for your state]
          </p>
          <p>
            {business.name} collects the name, phone number, ZIP code, optional email address, and optional property photos you submit through our quote forms solely to prepare and follow up on your exterior cleaning estimate.
          </p>
          <p>
            We do not sell or rent your contact details to third-party lead brokers. If you opt in to text messages, we use your number only to communicate about your quote and scheduling.
          </p>
          <p>
            Questions or deletion requests can be sent to {business.leadEmail} or by calling {business.phoneDisplay}.
          </p>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  const { business } = site;
  return (
    <>
      <SeoHead
        title={`Terms of Service | ${business.name}`}
        description={`Service terms and quote guidelines for ${business.name}.`}
        canonicalPath="/terms/"
      />
      <section className="py-14 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 bg-white rounded-lg border border-[#D5DCE6] p-6 sm:p-10 space-y-4">
          <h1 className="text-[#0B1F3A]">Terms of Service</h1>
          <p className="text-xs font-semibold text-[#4A5565]">
            [PLACEHOLDER: legal review — insert state-specific service agreement terms]
          </p>
          <p>
            Estimates provided online or by phone are based on the surface details and photos shared at the time of request. Final pricing is confirmed prior to work starting if on-site conditions differ materially from the initial description.
          </p>
          <p>
            Property owners confirm exterior water spigot access and agree to close windows and secure pets before scheduled service.
          </p>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  const { business } = site;
  return (
    <>
      <SeoHead
        title={`Page Not Found | ${business.shortName}`}
        description="The page you requested could not be found."
        canonicalPath="/404/"
      />
      <section className="py-20 bg-[#F7F9FC]">
        <div className="max-w-xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <h1 className="text-[#0B1F3A]">Page not found</h1>
          <p className="text-[#4A5565]">
            That link may have moved or typed differently. Head back to our main pages below.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="min-h-[48px] px-5 py-2.5 rounded-lg bg-[#0B1F3A] text-white font-bold text-sm inline-flex items-center"
            >
              Home
            </Link>
            <Link
              to="/services/"
              className="min-h-[48px] px-5 py-2.5 rounded-lg border border-[#D5DCE6] bg-white text-[#0B1F3A] font-bold text-sm inline-flex items-center"
            >
              Services
            </Link>
            <Link
              to="/quote/"
              className="min-h-[48px] px-5 py-2.5 rounded-lg bg-[#FFC72C] text-[#0E1116] font-bold text-sm inline-flex items-center"
            >
              Get my free quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
