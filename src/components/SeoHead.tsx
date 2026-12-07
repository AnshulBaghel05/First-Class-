import { useEffect } from 'react';
import { site, getActiveSocialLinks } from '../data/site';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  schemas?: Record<string, unknown>[];
}

export function SeoHead({ title, description, canonicalPath, schemas = [] }: SeoHeadProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (attr: 'name' | 'property', key: string, value: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    const baseUrl = site.business.siteUrl.replace(/\/$/, '');
    const canonicalUrl = `${baseUrl}${canonicalPath}`;

    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    // Replace route JSON-LD scripts cleanly
    document.querySelectorAll('script[data-fc-schema="true"]').forEach((node) => node.remove());

    const localBusinessSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'HomeAndConstructionBusiness',
      name: site.business.name,
      url: baseUrl,
      telephone: site.business.phoneDisplay,
      areaServed: site.areas.map((a) => ({
        '@type': 'City',
        name: a.name,
      })),
      sameAs: getActiveSocialLinks().map((l) => l.url),
    };

    if (site.business.hasPublicAddress) {
      localBusinessSchema.address = site.business.streetAddress;
    }

    const allSchemas = [localBusinessSchema, ...schemas];

    allSchemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-fc-schema', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [canonicalPath, description, schemas, title]);

  return null;
}
