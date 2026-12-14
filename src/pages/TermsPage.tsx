import { AlertCircle } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SITE_CONFIG } from '../config/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function TermsPage() {
  useDocumentMeta({
    title: 'Terms of Use',
    description:
      'CreatorLENS Terms of Use governing the CreatorLENS website and mobile application.',
    path: '/terms',
  });

  const entityLabel =
    SITE_CONFIG.legal.entityName ?? SITE_CONFIG.legal.unconfiguredEntityNotice;
  const jurisdictionLabel =
    SITE_CONFIG.legal.jurisdiction ?? SITE_CONFIG.legal.unconfiguredJurisdictionNotice;
  const contactEmail = SITE_CONFIG.contact.generalEmail;

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A78BFA] uppercase">Legal</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Terms of Use
          </h1>
          <p className="mt-3 font-mono text-xs text-[#A1A1AA]">
            Status: {SITE_CONFIG.legal.lastUpdated}
          </p>
        </Reveal>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#8B5CF6]/40 bg-[#17171F] p-5 text-sm leading-relaxed text-[#A1A1AA]">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#A78BFA]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-white">Pre-Launch Draft Notice</p>
            <p className="mt-1">
              These are pre-launch draft terms. The publisher and proposed jurisdiction are identified below; the terms still require legal review and finalization before public release.
            </p>
          </div>
        </div>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          <section>
            <h2 className="text-xl font-semibold text-white">1. Acceptance of Terms</h2>
            <p className="mt-3">
              By accessing the CreatorLENS website or using the CreatorLENS mobile application once
              released, you agree to these Terms of Use provided by{' '}
              <span className="text-white">{entityLabel}</span>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">2. Pre-Release Information</h2>
            <p className="mt-3">
              Features, device compatibility tiers, and release timelines described on this website
              are subject to change prior to general availability. Recording capabilities such as
              4K, 60 FPS, manual controls, and simultaneous dual-format capture depend on
              individual device hardware support.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">3. User Content</h2>
            <p className="mt-3">
              You retain full ownership of all video, audio, LUT files, and scripts you create or
              import using CreatorLENS. You are responsible for ensuring you have the necessary
              rights to record and publish your content.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">4. Intellectual Property</h2>
            <p className="mt-3">
              The CreatorLENS name, logo, website design, and software are the property of{' '}
              <span className="text-white">{entityLabel}</span> and may not be copied or
              redistributed without permission.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">5. Governing Law & Contact</h2>
            <p className="mt-3">
              These terms are governed by <span className="text-white">{jurisdictionLabel}</span>.{' '}
              {contactEmail ? (
                <>
                  Questions regarding these terms may be sent to{' '}
                  <a
                    href={`mailto:${contactEmail}`}
                    className="text-[#A78BFA] underline-offset-4 hover:underline"
                  >
                    {contactEmail}
                  </a>
                  .
                </>
              ) : (
                'Official contact details will be published here at launch.'
              )}
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
