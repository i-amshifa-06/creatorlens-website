import { Info } from 'lucide-react';
import { ConceptScreenCard } from '../components/ConceptScreenCard';
import { DownloadSection } from '../components/DownloadSection';
import { Reveal } from '../components/Reveal';
import { PREVIEW_SCREENS } from '../data/content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function PreviewPage() {
  useDocumentMeta({
    title: 'Product Preview',
    description:
      'Concept previews of the CreatorLENS mobile camera interface: dual-format viewfinder, color looks, Script Reader, and media library.',
    path: '/preview',
  });

  return (
    <>
      <section className="border-b border-[#27272F]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#27272F] bg-[#111116] px-3 py-1 text-xs font-medium text-[#A78BFA]">
              <span>Concept Previews</span>
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Inside the CreatorLENS experience.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Explore how CreatorLENS organizes dual-format framing, color grading, script reading,
              and session management into a clean dark interface.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#27272F] bg-[#111116] p-4 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
            <span>
              The visuals below are illustrative <strong>Concept Previews</strong> designed to
              demonstrate the CreatorLENS workflow. Verified device screenshots will be published
              here at launch.
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PREVIEW_SCREENS.map((screen) => (
              <ConceptScreenCard key={screen.id} screen={screen} />
            ))}
          </div>
        </div>
      </section>

      <DownloadSection />
    </>
  );
}
