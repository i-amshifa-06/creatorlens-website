import { Info } from 'lucide-react';
import { DownloadSection } from '../components/DownloadSection';
import { FeatureCard } from '../components/FeatureCard';
import { Reveal } from '../components/Reveal';
import { PRODUCT_FEATURES } from '../data/content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function FeaturesPage() {
  useDocumentMeta({
    title: 'Features',
    description:
      'Explore CreatorLENS features and current hardware verification status across Android and iOS.',
    path: '/features',
  });

  return (
    <>
      <section className="border-b border-[#27272F]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A78BFA] uppercase">
              Features
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Built for creators who shoot across formats.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Every tool in CreatorLENS is designed to streamline mobile production — with
              transparent reporting on what is physically verified today versus awaiting broader
              hardware testing.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_FEATURES.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>

          <Reveal className="mt-12 rounded-2xl border border-[#27272F] bg-[#111116] p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#A78BFA]" aria-hidden="true" />
              <div>
                <h2 className="text-base font-semibold text-white">
                  Hardware & Platform Verification Status
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  On Android, dual-format Tier B simultaneous recording, Tier C post-recording crop,
                  custom .cube LUT import/preview, and the Script Reader are verified on a physical
                  test device (Realme RMX3780). 4K Tier A capture, 60 FPS hardware capture, manual
                  hardware exposure/ISO/shutter controls, and full Media3 export/gallery sharing are
                  implemented in code and awaiting broader device testing. On iOS, unsigned builds
                  and simulator checks pass, while physical iPhone verification is pending.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <DownloadSection />
    </>
  );
}
