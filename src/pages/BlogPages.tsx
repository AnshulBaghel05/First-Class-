import { ArrowRight } from 'lucide-react';
import { site, type BlogPost } from '../data/site';
import { Link } from '../lib/router';
import { QuoteForm } from '../components/QuoteForm';
import { SeoHead } from '../components/SeoHead';

export function BlogHubPage() {
  const { business, blogPosts } = site;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${business.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${business.siteUrl}/blog/` },
    ],
  };

  return (
    <>
      <SeoHead
        title={`Exterior Cleaning Guides | ${business.shortName} Pressure Washing`}
        description={`Helpful homeowner guides on soft washing, driveway care, and pricing in ${business.cityRegion}.`}
        canonicalPath="/blog/"
        schemas={[breadcrumbSchema]}
      />

      <section className="bg-[#0B1F3A] text-white py-12 lg:py-16" data-surface="dark">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-4">
            <Link to="/" className="hover:text-[#FFC72C]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Blog</span>
          </nav>
          <h1 className="text-white">Exterior cleaning guides</h1>
        </div>
      </section>

      <div className="clean-line-divider" aria-hidden="true" />

      <section className="py-14 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <article key={post.slug} className="bg-white rounded-lg border border-[#D5DCE6] p-6 shadow-sm flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs text-[#4A5565] m-0 mb-2">{post.publishedAt}</p>
                <h2 className="text-2xl text-[#0B1F3A] m-0">{post.title}</h2>
                <p className="mt-2 text-sm sm:text-base text-[#4A5565] m-0">{post.summary}</p>
              </div>
              <Link
                to={`/blog/${post.slug}/`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1456C8] hover:underline min-h-[44px]"
              >
                <span>Read guide</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export function BlogPostPage({ post }: { post: BlogPost }) {
  const { business, services } = site;
  const canonicalPath = `/blog/${post.slug}/`;
  const relatedService = services.find((s) => s.slug === post.relatedServiceSlug);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${business.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${business.siteUrl}/blog/` },
      { '@type': 'ListItem', position: 3, name: post.title, item: `${business.siteUrl}${canonicalPath}` },
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.summary,
    author: {
      '@type': 'Organization',
      name: business.name,
    },
  };

  return (
    <>
      <SeoHead
        title={`${post.title} | ${business.shortName}`}
        description={post.summary}
        canonicalPath={canonicalPath}
        schemas={[breadcrumbSchema, articleSchema]}
      />

      <section className="bg-[#0B1F3A] text-white py-12 lg:py-16" data-surface="dark">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-4">
            <Link to="/" className="hover:text-[#FFC72C]">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/blog/" className="hover:text-[#FFC72C]">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Guide</span>
          </nav>
          <h1 className="text-white">{post.title}</h1>
          <p className="mt-3 text-sm text-white/75 m-0">{post.publishedAt}</p>
        </div>
      </section>

      <div className="clean-line-divider" aria-hidden="true" />

      <section className="py-14 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <article className="lg:col-span-7 bg-white rounded-lg border border-[#D5DCE6] p-6 sm:p-8 space-y-6">
            <p className="text-lg font-semibold text-[#0E1116] m-0">{post.summary}</p>
            {post.sections.map((sec) => (
              <div key={sec.heading} className="space-y-2">
                <h2 className="text-2xl text-[#0B1F3A] m-0">{sec.heading}</h2>
                <p className="text-[#4A5565] m-0">{sec.body}</p>
              </div>
            ))}

            {relatedService && (
              <div className="pt-4 border-t border-[#D5DCE6]">
                <p className="text-sm font-semibold text-[#4A5565] mb-2">Related service:</p>
                <Link
                  to={`/services/${relatedService.slug}/`}
                  className="inline-flex items-center gap-1.5 text-base font-bold text-[#1456C8] hover:underline"
                >
                  <span>{relatedService.pageTitle} in {business.city}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </article>

          <aside className="lg:col-span-5">
            <QuoteForm
              formId={`blog-${post.slug}-form`}
              defaultSurface={relatedService?.chipLabel}
              ctaLocation="form"
              sourcePage={canonicalPath}
            />
          </aside>
        </div>
      </section>
    </>
  );
}
