import Link from 'next/link'
import type { Channel, Family } from '@/lib/channels'
import PoiPin from '@/components/PoiPin'
import { RoadmapMark } from '@/components/RoadmapBadge'
import { isPlanned } from '@/lib/availability'

// Pin color per family; "platform" = the map the channel pins sit on (neutral ink).
export type Tag = Family | 'monetization' | 'platform' | 'closed-loop'
const tagStyles: Record<Tag, { wrap: string; pin: string; label: string }> = {
  acquisition: { wrap: 'text-brand bg-brand-tint', pin: 'text-brand', label: 'Acquisition' },
  activation: { wrap: 'text-emerald-700 bg-emerald-50', pin: 'text-emerald-500', label: 'Activation' },
  monetization: { wrap: 'text-amber-800 bg-amber-100', pin: 'text-amber-500', label: 'Monetization' },
  platform: { wrap: 'text-ink-soft bg-ink/[0.05]', pin: 'text-ink-faint', label: 'Platform' },
  // the bridge: attribution belongs to marketing AND monetization — rendered with both pins
  'closed-loop': { wrap: 'text-ink-mid bg-brand-tint', pin: 'text-brand', label: 'Marketing + Monetization' },
}

export function FamilyTag({ family }: { family: Tag }) {
  const s = tagStyles[family]
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${s.wrap}`}>
      <PoiPin className={`h-2.5 ${s.pin}`} />
      {family === 'closed-loop' && <PoiPin className="-ml-1.5 h-2.5 text-amber-500" />}
      {s.label}
    </span>
  )
}

export function ChannelLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-ink-soft">
      <span className="inline-flex items-center gap-1.5">
        <PoiPin className="h-3 text-brand" /> Acquisition — bring users to the door
      </span>
      <span className="inline-flex items-center gap-1.5">
        <PoiPin className="h-3 text-emerald-500" /> Activation &amp; lifecycle — engage them inside
      </span>
    </div>
  )
}

/** Legend for the homepage Monetization section: what the two pin colors mean there. */
export function PlatformLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-ink-soft">
      <span className="inline-flex items-center gap-1.5">
        <PoiPin className="h-3 text-amber-500" /> Monetization — plans, pricing and the revenue they earn
      </span>
      <span className="inline-flex items-center gap-1.5">
        <PoiPin className="h-3 text-ink-faint" /> Platform — the record underneath every channel
      </span>
    </div>
  )
}

export default function ChannelCard({ channel }: { channel: Channel }) {
  const Icon = channel.icon
  return (
    <Link
      href={`/channels/${channel.slug}`}
      className="group flex h-full flex-col rounded-tile border border-line bg-white p-6 shadow-tile transition-all duration-300 hover:-translate-y-1 hover:shadow-tile-lg">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-tint text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
          <Icon size={20} strokeWidth={2} />
        </div>
        <FamilyTag family={channel.family} />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <h3 className="font-display text-[18px] font-bold text-ink">{channel.name}</h3>
        {isPlanned(channel.availability) && <RoadmapMark kind={channel.availability} />}
      </div>
      <p className="mt-1.5 flex-1 text-[14px] leading-relaxed text-ink-mid">{channel.card}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-brand">
        Learn more
        <span className="transition-transform group-hover:translate-x-0.5">→</span>
      </span>
    </Link>
  )
}
