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
      'Explore CreatorLENS features: dual-format 16:9 and 9:16 recording, 4K and 60 FPS on supported devices, custom .cube LUTs, Script Reader, and local-first export.',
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
              Every tool in CreatorLENS is designed to streamline mobile production — from dual
              aspect-ratio framing and custom LUTs to an on-screen Script Reader.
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
                  Hardware & Device Compatibility Notice
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  Camera sensor resolutions, frame rates (including 4K and 60 FPS), manual controls,
                  and simultaneous dual-format encoding depend on your device&apos;s hardware and
                  operating system capabilities. CreatorLENS runs an on-device capability check to
                  configure supported recording modes accurately for your phone.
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
