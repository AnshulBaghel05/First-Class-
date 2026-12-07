import { lazy, Suspense, useEffect } from 'react';
import { site } from './data/site';
import { RouterProvider, useRouter } from './lib/router';
import { initScrollDepthTracking } from './lib/tracking';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StickyMobileBar } from './components/StickyMobileBar';
import { HomePage } from './pages/HomePage';

const ServicesHubPage = lazy(() =>
  import('./pages/ServicesHubPage').then((m) => ({ default: m.ServicesHubPage }))
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const ReviewsPage = lazy(() =>
  import('./pages/ReviewsPage').then((m) => ({ default: m.ReviewsPage }))
);
const AreasHubPage = lazy(() =>
  import('./pages/AreasPages').then((m) => ({ default: m.AreasHubPage }))
);
const AreaDetailPage = lazy(() =>
  import('./pages/AreasPages').then((m) => ({ default: m.AreaDetailPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutAndFaqPages').then((m) => ({ default: m.AboutPage }))
);
const FaqPage = lazy(() =>
  import('./pages/AboutAndFaqPages').then((m) => ({ default: m.FaqPage }))
);
const QuotePage = lazy(() =>
  import('./pages/QuoteAndThankYouPages').then((m) => ({ default: m.QuotePage }))
);
const ThankYouPage = lazy(() =>
  import('./pages/QuoteAndThankYouPages').then((m) => ({ default: m.ThankYouPage }))
);
const BlogHubPage = lazy(() =>
  import('./pages/BlogPages').then((m) => ({ default: m.BlogHubPage }))
);
const BlogPostPage = lazy(() =>
  import('./pages/BlogPages').then((m) => ({ default: m.BlogPostPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/LegalAnd404Pages').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/LegalAnd404Pages').then((m) => ({ default: m.TermsPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/LegalAnd404Pages').then((m) => ({ default: m.NotFoundPage }))
);

function RouteView() {
  const { pathname } = useRouter();

  useEffect(() => {
    return initScrollDepthTracking();
  }, [pathname]);

  if (pathname === '/') return <HomePage />;

  let pageNode = <NotFoundPage />;

  if (pathname === '/services/') {
    pageNode = <ServicesHubPage />;
  } else if (pathname.startsWith('/services/')) {
    const slug = pathname.replace(/^\/services\/|\/$/g, '');
    const service = site.services.find((s) => s.slug === slug);
    pageNode = service ? <ServiceDetailPage service={service} /> : <NotFoundPage />;
  } else if (pathname === '/gallery/') {
    pageNode = <GalleryPage />;
  } else if (pathname === '/reviews/') {
    pageNode = <ReviewsPage />;
  } else if (pathname === '/service-areas/') {
    pageNode = <AreasHubPage />;
  } else if (pathname.startsWith('/service-areas/')) {
    const slug = pathname.replace(/^\/service-areas\/|\/$/g, '');
    const area = site.areas.find((a) => a.slug === slug);
    pageNode = area ? <AreaDetailPage area={area} /> : <NotFoundPage />;
  } else if (pathname === '/about/') {
    pageNode = <AboutPage />;
  } else if (pathname === '/faq/') {
    pageNode = <FaqPage />;
  } else if (pathname === '/quote/') {
    pageNode = <QuotePage />;
  } else if (pathname === '/thank-you/') {
    pageNode = <ThankYouPage />;
  } else if (pathname === '/blog/') {
    pageNode = <BlogHubPage />;
  } else if (pathname.startsWith('/blog/')) {
    const slug = pathname.replace(/^\/blog\/|\/$/g, '');
    const post = site.blogPosts.find((p) => p.slug === slug);
    pageNode = post ? <BlogPostPage post={post} /> : <NotFoundPage />;
  } else if (pathname === '/privacy/') {
    pageNode = <PrivacyPage />;
  } else if (pathname === '/terms/') {
    pageNode = <TermsPage />;
  }

  return (
    <Suspense fallback={<div className="min-h-[40vh] bg-[#F7F9FC]" aria-busy="true" />}>
      {pageNode}
    </Suspense>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#0E1116]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#FFC72C] focus:text-[#0E1116] focus:font-bold"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <RouteView />
        </main>
        <Footer />
        <StickyMobileBar />
      </div>
    </RouterProvider>
  );
}
