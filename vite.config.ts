import fs from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

function resolveSiteUrl(): string {
  const explicit = process.env.VITE_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, '');

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  }

  return 'https://creatorlens-website.vercel.app';
}

interface RouteMeta {
  route: string;
  title: string;
  description: string;
  changefreq: string;
  priority: string;
  noindex?: boolean;
}

const PRIMARY_ROUTES: RouteMeta[] = [
  {
    route: '/',
    title: 'CreatorLENS — Shoot Once. Create Everywhere.',
    description:
      'One recording session. Two formats. A smarter mobile camera experience built for modern content creators.',
    changefreq: 'weekly',
    priority: '1.0',
  },
  {
    route: '/features',
    title: 'Features | CreatorLENS',
    description:
      'Explore CreatorLENS features: dual-format 16:9 and 9:16 recording, 4K and 60 FPS on supported devices, custom .cube LUTs, Script Reader, and local-first export.',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    route: '/preview',
    title: 'Product Preview | CreatorLENS',
    description:
      'Concept previews of the CreatorLENS mobile camera interface: dual-format viewfinder, color looks, Script Reader, and media library.',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    route: '/faq',
    title: 'FAQ | CreatorLENS',
    description:
      'Frequently asked questions about CreatorLENS, Android launch, iOS development, 4K, 60 FPS, custom .cube LUTs, and the Script Reader.',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    route: '/contact',
    title: 'Contact | CreatorLENS',
    description:
      'Get in touch with the CreatorLENS team for general, support, or business enquiries.',
    changefreq: 'monthly',
    priority: '0.6',
  },
  {
    route: '/privacy',
    title: 'Privacy Policy | CreatorLENS',
    description:
      'CreatorLENS Privacy Policy overview covering on-device camera capture, audio, LUTs, and local storage.',
    changefreq: 'monthly',
    priority: '0.4',
  },
  {
    route: '/terms',
    title: 'Terms of Use | CreatorLENS',
    description:
      'CreatorLENS Terms of Use governing the CreatorLENS website and mobile application.',
    changefreq: 'monthly',
    priority: '0.4',
  },
];

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function applyRouteMetaToHtml(baseHtml: string, siteUrl: string, meta: RouteMeta): string {
  const canonical = `${siteUrl}${meta.route === '/' ? '/' : meta.route}`;
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const robotsValue = meta.noindex ? 'noindex, nofollow' : 'index, follow';

  return baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
      `<meta name="robots" content="${robotsValue}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonical}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonical}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${safeDesc}" />`,
    );
}

function creatorLensSeoPlugin(siteUrl: string): Plugin {
  return {
    name: 'creatorlens-seo-static',
    transformIndexHtml(html) {
      return html.replace(/%SITE_URL%/g, siteUrl);
    },
    writeBundle(outputOptions) {
      const outDir = outputOptions.dir ?? path.resolve('dist');
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, 'utf-8');

      // Generate robots.txt
      const robotsTxt = [
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${siteUrl}/sitemap.xml`,
        '',
      ].join('\n');
      fs.writeFileSync(path.join(outDir, 'robots.txt'), robotsTxt, 'utf-8');

      // Generate sitemap.xml
      const urlEntries = PRIMARY_ROUTES.map(
        (r) => `  <url>
    <loc>${siteUrl}${r.route === '/' ? '/' : r.route}</loc>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
      ).join('\n');
      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemapXml, 'utf-8');

      // Prerender static route HTML metadata shells for primary routes
      for (const routeMeta of PRIMARY_ROUTES) {
        if (routeMeta.route === '/') continue;
        const routeDir = path.join(outDir, routeMeta.route.replace(/^\//, ''));
        fs.mkdirSync(routeDir, { recursive: true });
        const routeHtml = applyRouteMetaToHtml(baseHtml, siteUrl, routeMeta);
        fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8');
      }

      // Generate 404.html with noindex
      const notFoundHtml = applyRouteMetaToHtml(baseHtml, siteUrl, {
        route: '/404',
        title: 'Page Not Found | CreatorLENS',
        description: 'The requested page on CreatorLENS could not be found.',
        changefreq: 'monthly',
        priority: '0.0',
        noindex: true,
      });
      fs.writeFileSync(path.join(outDir, '404.html'), notFoundHtml, 'utf-8');
    },
  };
}

const siteUrl = resolveSiteUrl();

export default defineConfig({
  define: {
    __SITE_URL__: JSON.stringify(siteUrl),
  },
  plugins: [react(), tailwindcss(), creatorLensSeoPlugin(siteUrl)],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/react-dom') ||
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-router')
          ) {
            return 'react-vendor';
          }
          if (id.includes('node_modules/framer-motion')) {
            return 'motion-vendor';
          }
        },
      },
    },
  },
});
