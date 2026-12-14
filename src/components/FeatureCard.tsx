import {
  FileCode2,
  Gauge,
  Layers,
  Maximize2,
  Palette,
  ScrollText,
  Share2,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import type { FeatureItem } from '../data/content';

const ICON_MAP = {
  Layers,
  Maximize2,
  Gauge,
  Sliders,
  Palette,
  FileCode2,
  ScrollText,
  Share2,
  ShieldCheck,
} as const;

interface FeatureCardProps {
  feature: FeatureItem;
  compact?: boolean;
}

export function FeatureCard({ feature, compact = false }: FeatureCardProps) {
  const Icon = ICON_MAP[feature.iconName];

  const badgeTone =
    feature.statusType === 'verified-android'
      ? 'border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#A78BFA]'
      : 'border-[#27272F] bg-[#17171F] text-[#A1A1AA]';

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#27272F] bg-[#111116] p-6 transition-colors hover:border-[#8B5CF6]/40 hover:bg-[#17171F]/80">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#27272F] bg-[#17171F] text-[#A78BFA] transition-colors group-hover:border-[#8B5CF6]/40">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          {!compact && (
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${badgeTone}`}
            >
              {feature.statusLabel}
            </span>
          )}
        </div>
        <h3 className="mt-4 text-lg font-semibold text-white">{feature.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{feature.summary}</p>
        {!compact && (
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]/90">{feature.detail}</p>
        )}
      </div>

      <div className="mt-5 border-t border-[#27272F]/80 pt-3">
        <span className="font-mono text-[11px] text-[#A78BFA]">{feature.availabilityNote}</span>
      </div>
    </article>
  );
}
