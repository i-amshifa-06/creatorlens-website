import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Clapperboard,
  Download,
  Layers,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CameraMockup } from '../components/CameraMockup';
import { ConceptScreenCard } from '../components/ConceptScreenCard';
import { DownloadSection } from '../components/DownloadSection';
import { DualFormatComparison } from '../components/DualFormatComparison';
import { FeatureCard } from '../components/FeatureCard';
import { Reveal } from '../components/Reveal';
import { SITE_CONFIG } from '../config/site';
import { PREVIEW_SCREENS, PRODUCT_FEATURES } from '../data/content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function HomePage() {
  const shouldReduceMotion = useReducedMotion();

  useDocumentMeta({
    title: 'CreatorLENS',
    description:
      'One recording session. Two formats. A smarter mobile camera experience built for modern content creators.',
    path: '/',
  });

  const downloadUrl =
    SITE_CONFIG.release.androidApkUrl ?? SITE_CONFIG.release.androidReleasesPageUrl;

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#27272F]/60 py-16 sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-72 w-[640px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#27272F] bg-[#111116] px-3.5 py-1.5 text-xs font-medium text-[#A78BFA]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{SITE_CONFIG.release.androidStatus} &middot; iOS {SITE_CONFIG.release.iosStatus}</span>
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                Shoot Once.
                <br />
                <span className="text-[#A78BFA]">Create Everywhere.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                One recording session. Two formats. A smarter camera experience built for modern
                content creators.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#8B5CF6] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#7C3AED]"
                >
                  <Smartphone className="h-4 w-4" aria-hidden="true" />
                  <span>Download App</span>
                  <Download className="h-4 w-4" aria-hidden="true" />
                </a>

                <Link
                  to="/features"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#27272F] bg-[#111116] px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#8B5CF6]/50 hover:bg-[#17171F]"
                >
                  <span>Explore Features</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <p className="mt-3 text-xs text-[#A1A1AA]">
                {SITE_CONFIG.release.androidStatus} &middot; {SITE_CONFIG.release.androidInstallNote}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A1A1AA]">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                  16:9 Landscape + 9:16 Portrait
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                  On-Device Processing
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                  No Forced Watermark
                </span>
              </div>
            </motion.div>

            {/* Right Mockup */}
            <div className="lg:col-span-5">
              <CameraMockup />
            </div>
          </div>
        </div>
      </section>

      {/* CORE USP — DUAL FORMAT RECORDING */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A78BFA] uppercase">
              Core Workflow
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Built around dual-format creation.
            </h2>
            <p className="mt-3 text-base text-[#A1A1AA]">
              Produce widescreen and vertical video from one recording session without re-shooting
              every take.
            </p>
          </Reveal>

          <DualFormatComparison />
        </div>
      </section>

      {/* FEATURES OVERVIEW */}
      <section className="border-t border-[#27272F]/60 bg-[#111116]/40 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#A78BFA] uppercase">
                Capabilities
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Designed for serious mobile creators.
              </h2>
            </div>
            <Link
              to="/features"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A78BFA] transition-colors hover:text-white"
            >
              <span>View all 9 features</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_FEATURES.slice(0, 6).map((feature) => (
              <FeatureCard key={feature.id} feature={feature} compact />
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT PREVIEW TEASER */}
      <section className="border-t border-[#27272F]/60 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#A78BFA] uppercase">
                Interface
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                A distraction-free camera workspace.
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Illustrative concept previews of the CreatorLENS interface.
              </p>
            </div>
            <Link
              to="/preview"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A78BFA] transition-colors hover:text-white"
            >
              <span>Explore full preview gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PREVIEW_SCREENS.slice(0, 3).map((screen) => (
              <ConceptScreenCard key={screen.id} screen={screen} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CREATORLENS? */}
      <section className="border-t border-[#27272F]/60 bg-[#111116]/40 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A78BFA] uppercase">
              Why CreatorLENS
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Every platform wants a different frame.
            </h2>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="rounded-2xl border border-[#27272F] bg-[#111116] p-6 sm:p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#27272F] bg-[#17171F] text-[#A1A1AA]">
                <Clapperboard className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">The Problem</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Creators often need 16:9 widescreen video for YouTube and 9:16 vertical video for
                Reels, Shorts, or TikTok. Recording every take twice breaks creative momentum, while
                center-cropping widescreen footage later often cuts off subjects or degrades framing.
              </p>
            </Reveal>

            <Reveal
              delay={0.08}
              className="rounded-2xl border border-[#8B5CF6]/40 bg-[#111116] p-6 sm:p-8"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#17171F] text-[#A78BFA]">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">The CreatorLENS Approach</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                CreatorLENS simplifies your recording workflow by helping you produce landscape and
                portrait content from one recording session — with live dual framing, a built-in
                Script Reader, and custom LUT support right on your phone.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* DOWNLOAD / LAUNCH SECTION */}
      <DownloadSection />
    </>
  );
}
