import { motion, useReducedMotion } from 'framer-motion';
import { RefreshCw, Settings, SlidersHorizontal, Zap } from 'lucide-react';
import { useState } from 'react';

export function CameraMockup() {
  const shouldReduceMotion = useReducedMotion();
  const [activeZoom, setActiveZoom] = useState<'1x' | '2x' | '3x'>('1x');

  return (
    <motion.div
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
      animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[310px] sm:max-w-[330px]"
    >
      {/* Subtle violet ambient rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[44px] bg-[#8B5CF6]/10 blur-2xl"
      />

      {/* Smartphone Hardware Frame */}
      <div className="relative overflow-hidden rounded-[36px] border border-[#27272F] bg-[#0B0B10] p-2.5 shadow-2xl">
        {/* Screen */}
        <div className="relative overflow-hidden rounded-[28px] border border-[#27272F]/80 bg-[#050507]">
          {/* Top Status & Concept Badge */}
          <div className="flex items-center justify-between border-b border-[#27272F]/60 bg-[#08080B] px-3.5 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
              <span className="font-mono text-[10px] font-medium tracking-wider text-white uppercase">
                DUAL 16:9 + 9:16
              </span>
            </div>
            <span className="rounded-full border border-[#27272F] bg-[#17171F] px-2 py-0.5 text-[9px] font-medium text-[#A78BFA]">
              Concept Preview
            </span>
          </div>

          {/* Viewfinder Area */}
          <div className="space-y-2.5 p-3">
            {/* Upper 9:16 Portrait Pane */}
            <div className="relative mx-auto aspect-[9/11] w-[58%] overflow-hidden rounded-xl border border-[#8B5CF6]/50 bg-gradient-to-b from-[#17171F] via-[#111116] to-[#08080B]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(139,92,246,0.18),transparent_65%)]" />
              {/* Rule of thirds */}
              <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-20">
                <div className="border-r border-b border-white/30" />
                <div className="border-r border-b border-white/30" />
                <div className="border-b border-white/30" />
                <div className="border-r border-b border-white/30" />
                <div className="border-r border-b border-white/30" />
                <div className="border-b border-white/30" />
                <div className="border-r border-white/30" />
                <div className="border-r border-white/30" />
                <div />
              </div>

              {/* Framing Subject Silhouette */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="h-10 w-10 rounded-full border border-[#A78BFA]/40 bg-[#8B5CF6]/15" />
                <div className="mt-2 h-12 w-16 rounded-t-2xl border-t border-x border-[#A78BFA]/30 bg-[#8B5CF6]/10" />
              </div>

              <div className="absolute top-2 left-2 flex items-center gap-1 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[9px] text-white">
                <span>9:16</span>
                <span className="text-[#A78BFA]">PORTRAIT</span>
              </div>
              <div className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[9px] text-[#A1A1AA]">
                Reframe
              </div>
            </div>

            {/* Lower 16:9 Landscape Pane */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#27272F] bg-gradient-to-r from-[#111116] via-[#17171F] to-[#111116]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(167,139,250,0.14),transparent_60%)]" />
              {/* Crop window indicator inside 16:9 */}
              <div className="absolute inset-y-1.5 left-1/2 w-[31%] -translate-x-1/2 rounded border border-dashed border-[#8B5CF6]/70 bg-[#8B5CF6]/5" />
              <div className="absolute top-2 left-2 flex items-center gap-1.5 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[9px] text-white">
                <span>16:9</span>
                <span className="text-[#A1A1AA]">LANDSCAPE</span>
              </div>
              <div className="absolute top-2 right-2 flex items-center gap-1 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[9px] text-[#A1A1AA]">
                <SlidersHorizontal className="h-2.5 w-2.5 text-[#A78BFA]" />
                <span>PRO</span>
              </div>
            </div>

            {/* Zoom Selector */}
            <div className="flex items-center justify-center gap-2 pt-0.5">
              {(['1x', '2x', '3x'] as const).map((zoom) => (
                <button
                  key={zoom}
                  type="button"
                  onClick={() => setActiveZoom(zoom)}
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[10px] transition-colors ${
                    activeZoom === zoom
                      ? 'bg-[#8B5CF6] text-white'
                      : 'bg-[#17171F] text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {zoom}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom 5-Item Controls Bar */}
          <div className="flex items-center justify-between border-t border-[#27272F]/70 bg-[#08080B] px-4 py-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#17171F] text-[#A1A1AA]">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-mono text-[10px] text-[#A1A1AA]">{activeZoom}</span>

            {/* Record Button */}
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/80 p-1">
              <div className="h-full w-full rounded-full bg-[#EF4444]" />
            </div>

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#17171F] text-[#A1A1AA]">
              <Settings className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#17171F] text-[#A1A1AA]">
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
