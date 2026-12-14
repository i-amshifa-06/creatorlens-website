import { FileCode2, FolderOpen, Layers, Palette, ScrollText, Sliders } from 'lucide-react';
import type { PreviewScreenItem } from '../data/content';

interface ConceptScreenCardProps {
  screen: PreviewScreenItem;
}

export function ConceptScreenCard({ screen }: ConceptScreenCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#27272F] bg-[#111116] transition-colors hover:border-[#8B5CF6]/40">
      {/* Illustrative UI Mockup Header */}
      <div className="relative border-b border-[#27272F] bg-[#08080B] p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-wider text-[#A1A1AA] uppercase">
            Illustrative UI
          </span>
          <span className="rounded-full border border-[#27272F] bg-[#17171F] px-2.5 py-0.5 text-[10px] font-medium text-[#A78BFA]">
            {screen.badge}
          </span>
        </div>

        {/* Screen-specific illustrative frame */}
        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#27272F] bg-[#111116] p-3">
          {screen.id === 'camera-screen' && (
            <div className="flex h-full flex-col justify-between gap-2">
              <div className="mx-auto h-[54%] w-[44%] rounded-lg border border-[#8B5CF6]/50 bg-[#17171F] p-1.5">
                <span className="font-mono text-[9px] text-[#A78BFA]">9:16</span>
              </div>
              <div className="h-[36%] w-full rounded-lg border border-[#27272F] bg-[#17171F] p-1.5 flex items-center justify-between">
                <span className="font-mono text-[9px] text-[#A1A1AA]">16:9</span>
                <Layers className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
              </div>
            </div>
          )}

          {screen.id === 'dual-format' && (
            <div className="relative flex h-full items-center justify-center rounded-lg border border-[#27272F] bg-[#08080B]">
              <div className="h-[78%] w-[36%] rounded-md border-2 border-[#8B5CF6] bg-[#8B5CF6]/10 flex flex-col items-center justify-center">
                <span className="font-mono text-[10px] text-white">9:16</span>
                <span className="text-[9px] text-[#A78BFA]">Crop Box</span>
              </div>
              <span className="absolute top-2 left-2 font-mono text-[9px] text-[#A1A1AA]">
                16:9 MASTER
              </span>
            </div>
          )}

          {screen.id === 'color-looks' && (
            <div className="flex h-full flex-col justify-between">
              <div className="grid h-[65%] grid-cols-2 overflow-hidden rounded-lg border border-[#27272F]">
                <div className="bg-[#17171F] p-2 font-mono text-[9px] text-[#A1A1AA]">BEFORE</div>
                <div className="bg-gradient-to-br from-[#8B5CF6]/30 to-[#17171F] p-2 text-right font-mono text-[9px] text-white">
                  LUT 100%
                </div>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#17171F] px-2.5 py-1.5">
                <div className="flex items-center gap-1.5">
                  <Palette className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                  <span className="font-mono text-[10px] text-white">.cube 33×33×33</span>
                </div>
                <FileCode2 className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
              </div>
            </div>
          )}

          {screen.id === 'script-reader' && (
            <div className="flex h-full flex-col justify-between rounded-lg border border-[#27272F] bg-[#08080B] p-3">
              <div className="flex items-center justify-between border-b border-[#27272F] pb-1.5">
                <span className="flex items-center gap-1 font-mono text-[9px] text-[#A78BFA]">
                  <ScrollText className="h-3 w-3" aria-hidden="true" />
                  SCRIPT READER
                </span>
                <span className="font-mono text-[9px] text-[#A1A1AA]">NON-RECORDED</span>
              </div>
              <div className="space-y-1.5 py-1">
                <div className="h-2 w-11/12 rounded bg-white/80" />
                <div className="h-2 w-9/12 rounded bg-white/50" />
                <div className="h-2 w-10/12 rounded bg-white/30" />
              </div>
              <div className="flex justify-between font-mono text-[9px] text-[#A1A1AA]">
                <span>Speed 1.2x</span>
                <span>Mirror: Off</span>
              </div>
            </div>
          )}

          {screen.id === 'media-library' && (
            <div className="flex h-full flex-col justify-between gap-2">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-white">
                  <FolderOpen className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                  SESSION_014
                </span>
                <span className="font-mono text-[9px] text-[#A1A1AA]">2 CLIPS</span>
              </div>
              <div className="grid flex-1 grid-cols-2 gap-2">
                <div className="rounded-lg border border-[#27272F] bg-[#17171F] p-2 flex flex-col justify-between">
                  <span className="font-mono text-[9px] text-[#A78BFA]">16:9</span>
                  <span className="font-mono text-[9px] text-[#A1A1AA]">MP4 &middot; H.264</span>
                </div>
                <div className="rounded-lg border border-[#8B5CF6]/40 bg-[#17171F] p-2 flex flex-col justify-between">
                  <span className="font-mono text-[9px] text-[#A78BFA]">9:16</span>
                  <span className="font-mono text-[9px] text-[#A1A1AA]">MP4 &middot; H.264</span>
                </div>
              </div>
            </div>
          )}

          {screen.id === 'recording-interface' && (
            <div className="flex h-full flex-col justify-between rounded-lg border border-[#27272F] bg-[#08080B] p-2.5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 font-mono text-[9px] text-white">
                  <Sliders className="h-3 w-3 text-[#A78BFA]" aria-hidden="true" />
                  MANUAL CONTROLS
                </span>
                <span className="font-mono text-[9px] text-[#A78BFA]">PEAKING ON</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded bg-[#17171F] p-1.5 text-center">
                  <div className="font-mono text-[9px] text-[#A1A1AA]">ISO</div>
                  <div className="font-mono text-[10px] text-white">400</div>
                </div>
                <div className="rounded bg-[#17171F] p-1.5 text-center">
                  <div className="font-mono text-[9px] text-[#A1A1AA]">SHUTTER</div>
                  <div className="font-mono text-[10px] text-white">1/60</div>
                </div>
                <div className="rounded bg-[#17171F] p-1.5 text-center">
                  <div className="font-mono text-[9px] text-[#A1A1AA]">WB</div>
                  <div className="font-mono text-[10px] text-white">5600K</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Text Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-white">{screen.title}</h3>
        <p className="mt-1 text-xs font-medium text-[#A78BFA]">{screen.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{screen.description}</p>
      </div>
    </article>
  );
}
