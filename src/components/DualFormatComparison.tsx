import { CheckCircle2, Film, Info, Smartphone, Monitor } from 'lucide-react';
import { Reveal } from './Reveal';

export function DualFormatComparison() {
  return (
    <Reveal className="rounded-2xl border border-[#27272F] bg-[#111116] p-6 sm:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left: Visual 16:9 + 9:16 Comparison */}
        <div className="lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-12 sm:items-stretch">
            {/* 16:9 Landscape Card */}
            <div className="flex flex-col justify-between rounded-xl border border-[#27272F] bg-[#17171F] p-4 sm:col-span-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Monitor className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white">Landscape Video</span>
                </div>
                <span className="rounded-md border border-[#27272F] bg-[#08080B] px-2 py-0.5 font-mono text-xs text-[#A78BFA]">
                  16:9
                </span>
              </div>

              <div className="my-4 flex aspect-video w-full items-center justify-center rounded-lg border border-[#27272F] bg-[#08080B] p-3 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.12),transparent_70%)]" />
                <div className="relative flex flex-col items-center text-center">
                  <span className="font-mono text-xs text-white">WIDESCREEN MASTER</span>
                  <span className="mt-1 text-[11px] text-[#A1A1AA]">
                    YouTube &middot; Desktop &middot; Long-form
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#A1A1AA]">
                Full horizontal framing captured cleanly for widescreen platforms.
              </p>
            </div>

            {/* 9:16 Portrait Card */}
            <div className="flex flex-col justify-between rounded-xl border border-[#8B5CF6]/40 bg-[#17171F] p-4 sm:col-span-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white">Portrait Video</span>
                </div>
                <span className="rounded-md border border-[#8B5CF6]/40 bg-[#08080B] px-2 py-0.5 font-mono text-xs text-[#A78BFA]">
                  9:16
                </span>
              </div>

              <div className="my-4 flex aspect-[9/12] max-h-44 w-full items-center justify-center rounded-lg border border-[#8B5CF6]/30 bg-[#08080B] p-3 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(139,92,246,0.18),transparent_70%)]" />
                <div className="relative flex flex-col items-center text-center">
                  <span className="font-mono text-xs text-white">VERTICAL CUT</span>
                  <span className="mt-1 text-[11px] text-[#A1A1AA]">
                    Reels &middot; Shorts &middot; TikTok
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#A1A1AA]">
                Independent vertical framing from the same recording session.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Workflow Explanation */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#27272F] bg-[#17171F] px-3 py-1 text-xs font-medium text-[#A78BFA]">
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            <span>One Recording Session</span>
          </div>

          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            One take. Two ready-to-publish formats.
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Instead of filming every scene twice or awkwardly cropping widescreen footage later,
            CreatorLENS lets you frame and produce both 16:9 landscape and 9:16 portrait outputs from
            a single session.
          </p>

          <ul className="mt-5 space-y-2.5 text-sm text-[#A1A1AA]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
              <span>Live dual-pane preview for landscape and portrait framing</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
              <span>Adjustable 9:16 crop window with smooth reframe controls</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
              <span>Automatic device capability check before recording</span>
            </li>
          </ul>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#27272F] bg-[#08080B] p-3.5 text-xs leading-relaxed text-[#A1A1AA]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
            <span>
              Simultaneous dual-format recording depends on device hardware support. On devices that
              sustain one live video encoder, CreatorLENS can generate the portrait output after
              recording stops.
            </span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
