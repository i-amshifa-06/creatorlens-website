import { AlertCircle } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SITE_CONFIG } from '../config/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function PrivacyPolicyPage() {
  useDocumentMeta({
    title: 'Privacy Policy',
    description:
      'CreatorLENS Privacy Policy overview covering on-device camera capture, audio, LUTs, and local storage.',
    path: '/privacy',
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
            Privacy Policy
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
              This is a pre-launch draft. It describes the intended on-device processing model and must be checked against the complete app, website hosting configuration, third-party services, and applicable privacy requirements before public release.
            </p>
          </div>
        </div>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          <section>
            <h2 className="text-xl font-semibold text-white">1. Operator Information</h2>
            <p className="mt-3">
              CreatorLENS is operated by <span className="text-white">{entityLabel}</span> under{' '}
              <span className="text-white">{jurisdictionLabel}</span>.{' '}
              {contactEmail ? (
                <>
                  For privacy enquiries, contact{' '}
                  <a
                    href={`mailto:${contactEmail}`}
                    className="text-[#A78BFA] underline-offset-4 hover:underline"
                  >
                    {contactEmail}
                  </a>
                  .
                </>
              ) : (
                'Official privacy contact details will be published here at launch.'
              )}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">2. On-Device Application Processing</h2>
            <p className="mt-3">
              In the CreatorLENS mobile application, camera capture, audio recording, dual-format
              cropping, GPU color grading, .cube LUT rendering, teleprompter display, playback, and
              MP4 export are engineered to run strictly on your device. CreatorLENS does not upload
              your videos, audio recordings, LUT files, or scripts to external servers during
              capture, grading, or export.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">3. Device Permissions</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-white">Camera:</strong> Used solely to display the live
                viewfinder and record video streams when entering the capture workflow.
              </li>
              <li>
                <strong className="text-white">Microphone:</strong> Used solely to capture synced
                audio during recording.
              </li>
              <li>
                <strong className="text-white">Media Gallery Write Access:</strong> Used strictly to
                save finalized recordings and exported clips to your device gallery without broad
                library scanning.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">4. Local Storage & Deletion</h2>
            <p className="mt-3">
              Session metadata, custom color presets, recording presets, imported .cube LUT copies,
              and device capability cache entries are stored locally on your device in an on-device
              database and app-private storage. Deleting a session or uninstalling the application
              removes its local app-private data.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">5. Website Hosting & Logs</h2>
            <p className="mt-3">
              This website is a static web application hosted on Vercel. Standard hosting
              infrastructure logs (such as IP address and request metadata) may be processed by the
              hosting provider in accordance with their policies. No third-party advertising SDKs or
              behavioral analytics trackers are embedded on this website.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
