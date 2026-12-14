import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The requested page on CreatorLENS could not be found.',
    path: '/404',
    noindex: true,
  });

  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-md text-center">
        <p className="font-mono text-sm font-medium tracking-widest text-[#A78BFA] uppercase">
          Error 404
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Frame not found.
        </h1>
        <p className="mt-4 text-base text-[#A1A1AA]">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#8B5CF6] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#7C3AED]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/features"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-[#27272F] bg-[#111116] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#8B5CF6]/50"
          >
            Explore Features
          </Link>
        </div>
      </div>
    </section>
  );
}
