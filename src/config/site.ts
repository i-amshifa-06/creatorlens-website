/**
 * Centralized CreatorLENS website configuration.
 *
 * Production URL resolution order:
 * 1. VITE_SITE_URL environment variable
 * 2. Build-time Vercel URL (VERCEL_PROJECT_PRODUCTION_URL / VERCEL_URL)
 * 3. Explicit pre-deployment placeholder
 */

const normalizeUrl = (url: string) => url.replace(/\/+$/, '');

const resolvedSiteUrl = normalizeUrl(
  import.meta.env.VITE_SITE_URL?.trim() ||
    (typeof __SITE_URL__ !== 'undefined' ? __SITE_URL__ : '') ||
    'https://creatorlens-website.vercel.app',
);

const cleanEnv = (value: string | undefined): string | null => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
};

export const SITE_CONFIG = {
  brand: {
    name: 'CreatorLENS',
    tagline: 'Shoot Once. Create Everywhere.',
    shortDescription:
      'One recording session. Two formats. A smarter mobile camera experience built for modern content creators.',
  },

  canonicalUrl: resolvedSiteUrl,
  socialImagePath: '/icon-512.png',

  release: {
    // Set to the official Google Play URL when the app is live
    androidPlayStoreUrl: null as string | null,
    androidStatus: 'Coming Soon',
    // Set to the official App Store URL when iOS is released
    iosAppStoreUrl: null as string | null,
    iosStatus: 'In Development',
    launchNote: 'CreatorLENS is preparing for launch. Stay tuned.',
  },

  // Configure via .env / Vercel Environment Variables or directly below before launch
  contact: {
    generalEmail: cleanEnv(import.meta.env.VITE_CONTACT_GENERAL_EMAIL),
    supportEmail: cleanEnv(import.meta.env.VITE_CONTACT_SUPPORT_EMAIL),
    businessEmail: cleanEnv(import.meta.env.VITE_CONTACT_BUSINESS_EMAIL),
    unconfiguredNotice: 'Official contact address will be published at launch.',
  },

  // Configure via .env / Vercel Environment Variables or directly below before launch
  legal: {
    entityName: cleanEnv(import.meta.env.VITE_LEGAL_ENTITY_NAME),
    jurisdiction: cleanEnv(import.meta.env.VITE_LEGAL_JURISDICTION),
    lastUpdated: 'Pre-Launch Draft — Pending Finalization',
    unconfiguredEntityNotice: 'the CreatorLENS publisher (details to be finalized prior to public release)',
    unconfiguredJurisdictionNotice: 'the applicable jurisdiction to be confirmed prior to public release',
  },

  navigation: [
    { label: 'Home', path: '/' },
    { label: 'Features', path: '/features' },
    { label: 'Preview', path: '/preview' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Contact', path: '/contact' },
  ],
} as const;
