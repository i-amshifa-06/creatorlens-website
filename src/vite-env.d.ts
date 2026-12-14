/// <reference types="vite/client" />

declare const __SITE_URL__: string;

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_CONTACT_GENERAL_EMAIL?: string;
  readonly VITE_CONTACT_SUPPORT_EMAIL?: string;
  readonly VITE_CONTACT_BUSINESS_EMAIL?: string;
  readonly VITE_LEGAL_ENTITY_NAME?: string;
  readonly VITE_LEGAL_JURISDICTION?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
