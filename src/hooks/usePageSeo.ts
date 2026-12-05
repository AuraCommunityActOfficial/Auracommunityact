import { useEffect } from 'react';
import {
  buildStructuredData,
  normalizeRoutePath,
  ORGANIZATION,
  PAGE_SEO,
} from '../data/siteData';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function usePageSeo(pathname: string) {
  useEffect(() => {
    const normalized = normalizeRoutePath(pathname);
    const meta = PAGE_SEO[normalized] || PAGE_SEO['/404'];

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'robots', meta.noIndex ? 'noindex, follow' : 'index, follow');
    upsertCanonical(meta.canonical);

    // Open Graph
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', ORGANIZATION.name);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', meta.canonical);
    upsertMeta('property', 'og:image', ORGANIZATION.logo);

    // Twitter Cards
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', ORGANIZATION.logo);

    // Structured Data (JSON-LD)
    const existingScripts = document.head.querySelectorAll('script[data-aura-seo="jsonld"]');
    existingScripts.forEach((node) => node.remove());

    const schemas = buildStructuredData(normalized);
    schemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-aura-seo', 'jsonld');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [pathname]);
}
