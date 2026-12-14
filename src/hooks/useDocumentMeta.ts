import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/site';

interface DocumentMetaOptions {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
}

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export function useDocumentMeta({
  title,
  description,
  path = '/',
  noindex = false,
}: DocumentMetaOptions) {
  useEffect(() => {
    const fullTitle =
      title === SITE_CONFIG.brand.name
        ? `${SITE_CONFIG.brand.name} — ${SITE_CONFIG.brand.tagline}`
        : `${title} | ${SITE_CONFIG.brand.name}`;

    const canonicalUrl = `${SITE_CONFIG.canonicalUrl}${path === '/' ? '/' : path}`;
    const absoluteSocialImage = `${SITE_CONFIG.canonicalUrl}${SITE_CONFIG.socialImagePath}`;

    document.title = fullTitle;

    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[name="robots"]', noindex ? 'noindex, nofollow' : 'index, follow');

    setMetaContent('meta[property="og:title"]', fullTitle);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[property="og:image"]', absoluteSocialImage);

    setMetaContent('meta[name="twitter:title"]', fullTitle);
    setMetaContent('meta[name="twitter:description"]', description);
    setMetaContent('meta[name="twitter:image"]', absoluteSocialImage);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', canonicalUrl);
    }
  }, [title, description, path, noindex]);
}
