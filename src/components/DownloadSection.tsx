import { Download, ExternalLink, Smartphone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from './Reveal';

export function DownloadSection() {
  const {
    androidApkUrl,
    androidReleasesPageUrl,
    androidInstallNote,
    androidPlayStoreUrl,
    androidStatus,
    iosAppStoreUrl,
    iosStatus,
    launchNote,
  } = SITE_CONFIG.release;

  const androidDownloadUrl = androidPlayStoreUrl ?? androidApkUrl ?? androidReleasesPageUrl;
  const isDirectApk = !androidPlayStoreUrl && Boolean(androidApkUrl);

  return (
    <section id="download" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl border border-[#27272F] bg-[#111116] px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-[#8B5CF6]/12 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <img
              src="/icon-192.png"
              alt="CreatorLENS app icon"
              className="mx-auto h-14 w-14 rounded-2xl border border-[#27272F] object-cover shadow-lg"
              width={56}
              height={56}
              loading="lazy"
            />

            <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Your next creation starts here.
            </h2>
            <p className="mt-3 text-base text-[#A1A1AA] sm:text-lg">{launchNote}</p>

            {/* Platform Status Cards */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {/* Android */}
              <div className="flex flex-col items-center justify-between rounded-2xl border border-[#8B5CF6]/40 bg-[#17171F] p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Smartphone className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                  <span>Android</span>
                  <span className="rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#A78BFA]">
                    {androidStatus}
                  </span>
                </div>

                <div className="mt-4 flex flex-col items-center gap-2.5">
                  <a
                    href={androidDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#8B5CF6] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#7C3AED]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {androidPlayStoreUrl
                        ? 'Get on Google Play'
                        : isDirectApk
                          ? 'Download App'
                          : 'View GitHub Releases'}
                    </span>
                  </a>

                  {isDirectApk && (
                    <a
                      href={androidReleasesPageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#A78BFA] transition-colors hover:text-white"
                    >
                      <span>View release notes on GitHub</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}

                  <p className="text-xs leading-relaxed text-[#A1A1AA]">{androidInstallNote}</p>
                </div>
              </div>

              {/* iOS */}
              <div className="flex flex-col items-center justify-between rounded-2xl border border-[#27272F] bg-[#17171F] p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Smartphone className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                  <span>iOS</span>
                </div>
                {iosAppStoreUrl ? (
                  <a
                    href={iosAppStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#7C3AED]"
                  >
                    <span>Download on App Store</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="mt-3">
                    <span className="inline-flex items-center rounded-full border border-[#27272F] bg-[#08080B] px-3 py-1 text-xs font-medium text-[#A1A1AA]">
                      {iosStatus}
                    </span>
                    <p className="mt-2 text-xs text-[#A1A1AA]">
                      Currently in development. Release details will be shared after Android launch.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
