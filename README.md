# CreatorLENS — Official Website

**Shoot Once. Create Everywhere.**

Official marketing and launch-preparation website for **CreatorLENS**, a mobile camera application designed for modern content creators to produce **16:9 landscape** and **9:16 portrait** video from a single recording session.

---

## 1. Project Overview

- **Brand:** CreatorLENS
- **Tagline:** Shoot Once. Create Everywhere.
- **Initial Release Platform:** Android (Preparing for launch)
- **Secondary Platform:** iOS (In development)
- **Hosting Target:** Vercel Free (static SPA)
- **Separation Notice:** This repository (`creatorlens-website`) is completely independent from the CreatorLENS Flutter mobile application repository.

---

## 2. Technology Stack

- **React 19** + **TypeScript**
- **Vite** (build tool & dev server)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM** (client-side routing across all 8 pages)
- **Framer Motion** (subtle animations respecting `prefers-reduced-motion`)
- **Lucide React** (UI icons)

---

## 3. Folder Structure

```text
creatorlens-website/
├── public/
│   ├── creatorlens-icon.png      # Official CreatorLENS app icon
│   ├── robots.txt                # Search engine crawler rules
│   ├── site.webmanifest          # Web app manifest
│   └── sitemap.xml               # Static sitemap (update domain after deploy)
├── src/
│   ├── assets/
│   │   └── creatorlens-icon.png  # Bundled brand asset copy
│   ├── components/
│   │   ├── CameraMockup.tsx      # Hero smartphone UI mockup (Concept Preview)
│   │   ├── ConceptScreenCard.tsx # Gallery preview cards (Concept Preview)
│   │   ├── DownloadSection.tsx   # Launch & store link section
│   │   ├── DualFormatComparison.tsx # 16:9 vs 9:16 workflow visual
│   │   ├── FeatureCard.tsx       # Reusable feature card
│   │   ├── Footer.tsx            # Site footer with dynamic copyright year
│   │   ├── Layout.tsx            # Shared page layout + skip link
│   │   ├── Navbar.tsx            # Sticky responsive navbar + mobile drawer
│   │   └── Reveal.tsx            # Reduced-motion-aware scroll reveal
│   ├── config/
│   │   └── site.ts               # Centralized URLs, release status, emails & legal placeholders
│   ├── data/
│   │   └── content.ts            # Verified features, FAQ items, preview definitions
│   ├── hooks/
│   │   └── useDocumentMeta.ts    # Per-page title, meta description & canonical updater
│   ├── pages/
│   │   ├── ContactPage.tsx
│   │   ├── FaqPage.tsx
│   │   ├── FeaturesPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── NotFoundPage.tsx
│   │   ├── PreviewPage.tsx
│   │   ├── PrivacyPolicyPage.tsx
│   │   └── TermsPage.tsx
│   ├── App.tsx                   # Route definitions & MotionConfig
│   ├── index.css                 # Tailwind v4 theme tokens & base styles
│   └── main.tsx                  # React entry point
├── index.html                    # Root HTML, SEO & Open Graph tags
├── package.json
├── tsconfig.json
├── vercel.json                   # Vercel SPA rewrite & security/cache headers
└── vite.config.ts
```

---

## 4. Installation Instructions

Ensure **Node.js 20+** and **npm** are installed.

```bash
cd creatorlens-website
npm install
```

---

## 5. Local Development Instructions

Start the Vite development server with hot reload:

```bash
npm run dev
```

Open the local URL printed in the terminal (typically `http://localhost:5173`).

---

## 6. Production Build Instructions

Run TypeScript type-checking, linting, and production bundling:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Preview the production `dist/` output locally:

```bash
npm run preview
```

---

## 7. GitHub Repository Setup

Initialize and push `creatorlens-website` to its own dedicated GitHub repository (do **not** push the Flutter mobile app into this repo):

```bash
cd creatorlens-website
git status
git add .
git commit -m "Initial CreatorLENS website"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/creatorlens-website.git
git push -u origin main
```

---

## 8. Vercel Deployment Steps (Free Tier)

1. Sign in to [Vercel](https://vercel.com) with your GitHub account.
2. Click **Add New... → Project** and import your `creatorlens-website` repository.
3. Verify the project settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.
5. `vercel.json` is already configured with SPA rewrites (`/(.*) -> /index.html`), so direct navigation to `/features`, `/preview`, `/faq`, `/contact`, `/privacy`, `/terms`, and unknown 404 routes works automatically.
6. After deployment, update `canonicalUrl` in `src/config/site.ts`, `index.html`, `public/robots.txt`, and `public/sitemap.xml` with your live Vercel URL (or custom domain).

---

## 9. How to Update the Website

- **Copy, Features, FAQ, Preview definitions:** Edit `src/data/content.ts`.
- **Release status, URLs, emails, legal placeholders:** Edit `src/config/site.ts`.
- **Pages & Components:** Edit files under `src/pages/` and `src/components/`.
- Always run `npx tsc --noEmit`, `npm run lint`, and `npm run build` before committing changes.

---

## 10. How to Add the Play Store Link After Release

Open `src/config/site.ts` and update `release.androidPlayStoreUrl`:

```ts
release: {
  androidPlayStoreUrl: 'https://play.google.com/store/apps/details?id=com.creatorlens.app',
  androidStatus: 'Available on Google Play',
  // ...
}
```

The Download section on the website will automatically switch from the **"Coming Soon"** badge to an active **"Get on Google Play"** button.

---

## 11. How to Replace Mockups with Actual Application Screenshots

Currently, `CameraMockup.tsx` and `ConceptScreenCard.tsx` display illustrative **Concept Previews**. Once you capture verified release screenshots:

1. Place optimized `.webp` or `.png` screenshots in `src/assets/screenshots/` (or `public/screenshots/`).
2. Update `src/components/CameraMockup.tsx` to render your verified camera screenshot inside the phone bezel and remove the `Concept Preview` badge.
3. Update `src/components/ConceptScreenCard.tsx` to render `<img src="..." alt="..." loading="lazy" />` for each screen and update `badge` in `src/data/content.ts` (e.g., to `App Screenshot`).

---

## 12. How to Configure Real Contact Information

Open `src/config/site.ts` and replace `null` with your official email addresses:

```ts
contact: {
  generalEmail: 'hello@yourdomain.com',
  // ...
  supportEmail: 'support@yourdomain.com',
  // ...
  businessEmail: 'business@yourdomain.com',
  // ...
}
```

When an email is set, the Contact, Privacy Policy, and Terms of Use pages will automatically render clickable `mailto:` links instead of placeholders.
