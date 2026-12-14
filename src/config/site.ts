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
    // Verified official GitHub Android APK release (v1.0.0)
    androidReleaseVersion: 'v1.0.0',
    androidApkUrl:
      'https://github.com/i-amshifa-06/CreatorLENS/releases/download/v1.0.0/app-release.apk' as
        | string
        | null,
    androidReleasesPageUrl: 'https://github.com/i-amshifa-06/CreatorLENS/releases',
    androidInstallNote: 'Android installation may require allowing installs from this source.',
    // Set to the official Google Play URL when the app is live on Play Store
    androidPlayStoreUrl: null as string | null,
    androidStatus: 'Android APK · v1.0.0',
    // Set to the official App Store URL when iOS is released
    iosAppStoreUrl: null as string | null,
    iosStatus: 'In Development',
    launchNote: 'Download the official Android APK release (v1.0.0). iOS is currently in development.',
  },

  // Configure via .env / Vercel Environment Variables or directly below before launch
  contact: {
    generalEmail: cleanEnv(import.meta.env.VITE_CONTACT_GENERAL_EMAIL) ?? 'creatorlens.support@gmail.com',
    supportEmail: cleanEnv(import.meta.env.VITE_CONTACT_SUPPORT_EMAIL) ?? 'creatorlens.support@gmail.com',
    businessEmail: cleanEnv(import.meta.env.VITE_CONTACT_BUSINESS_EMAIL) ?? 'creatorlens.support@gmail.com',
    unconfiguredNotice: 'Contact CreatorLENS using the email address shown on this page.',
  },

  // Configure via .env / Vercel Environment Variables or directly below before launch
  legal: {
    entityName: cleanEnv(import.meta.env.VITE_LEGAL_ENTITY_NAME) ?? 'Mohiadeen Shifaul Kareem MI (individual developer)',
    jurisdiction: cleanEnv(import.meta.env.VITE_LEGAL_JURISDICTION) ?? 'India',
    lastUpdated: 'Pre-Launch Draft — Legal Review Pending',
    unconfiguredEntityNotice: 'the CreatorLENS publisher',
    unconfiguredJurisdictionNotice: 'India',
  },

  navigation: [
    { label: 'Home', path: '/' },
    { label: 'Features', path: '/features' },
    { label: 'Preview', path: '/preview' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Contact', path: '/contact' },
  ],
} as const;
