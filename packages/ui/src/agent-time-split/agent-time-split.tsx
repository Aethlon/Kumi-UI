import * as React from "react"
import { HourglassIcon as Hourglass } from "@kumi/icons"

import {
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { cn } from "@kumi/utils"

import type { AgentTimeSplitTone } from "./agent-time-split.types"
import { agentTimeSplitToneClass } from "./agent-time-split.variants"

interface AgentTimeBucket {
  id: string
  label: string
  seconds: number
  intensity?: number
  /** Telemetry hue for this bucket. Omit to infer the canonical category
   *  hue from `id`/`label` (working/thinking → sky, tool → violet,
   *  waiting/blocked → amber, idle/paused → muted); unknown buckets cycle
   *  the semantic palette by position. */
  tone?: AgentTimeSplitTone
}

const FALLBACK_TONES: AgentTimeSplitTone[] = [
  "sky",
  "violet",
  "emerald",
  "cyan",
  "amber",
  "orange",
  "rose",
]

function resolveBucketTone(bucket: AgentTimeBucket, index: number): AgentTimeSplitTone {
  if (bucket.tone) return bucket.tone
  const haystack = `${bucket.id} ${bucket.label}`.toLowerCase()
  if (/wait|blocked|pending|approval|needs you/.test(haystack)) return "amber"
  if (/tool/.test(haystack)) return "violet"
  if (/idle|paused|pause|rest/.test(haystack)) return "muted"
  if (/work|think|reason|generat|running|active/.test(haystack)) return "sky"
  return FALLBACK_TONES[index % FALLBACK_TONES.length] ?? "muted"
}

function formatSeconds(sec: number) {
  if (sec >= 60) {
    const mins = Math.floor(sec / 60)
    const rem = Math.round(sec % 60)
    return `${mins}m ${String(rem).padStart(2, "0")}s`
  }
  return `${sec.toFixed(1).replace(/\.0$/, "")}s`
}

function AgentTimeSplit({
  buckets,
  title = "Time allocation",
  subtitle,
  tickCount = 48,
  showTelemetry = true,
  className,
}: {
  buckets: AgentTimeBucket[]
  title?: string
  subtitle?: string
  tickCount?: number
  showTelemetry?: boolean
  className?: string
}) {
  const [activeId, setActiveId] = React.useState<string | null>(null)
  const total = Math.max(
    0.001,
    buckets.reduce((sum, b) => sum + Math.max(0, b.seconds), 0),
  )

  const sortedTop = [...buckets].sort((a, b) => b.seconds - a.seconds)[0]
  const activeBucket = buckets.find((b) => b.id === activeId) ?? sortedTop
  const readoutTone: AgentTimeSplitTone = activeBucket
    ? resolveBucketTone(activeBucket, Math.max(0, buckets.indexOf(activeBucket)))
    : "muted"

  const ticks = React.useMemo(() => {
    const out: { bucketId: string; shade: number; tone: AgentTimeSplitTone }[] = []
    buckets.forEach((bucket, index) => {
      const share = Math.max(0, bucket.seconds) / total
      const count = Math.max(1, Math.round(share * tickCount))
      const shade = bucket.intensity ?? Math.max(0.22, 1 - index * 0.24)
      const tone = resolveBucketTone(bucket, index)
      for (let i = 0; i < count && out.length < tickCount; i += 1) {
        out.push({ bucketId: bucket.id, shade, tone })
      }
    })
    while (out.length < tickCount && buckets.length > 0) {
      const last = buckets[buckets.length - 1]
      out.push({
        bucketId: last.id,
        shade: 0.2,
        tone: resolveBucketTone(last, buckets.length - 1),
      })
    }
    return out
  }, [buckets, tickCount, total])

  return (
    <AgentSurface
      data-slot="agent-time-split"
      aria-label={title}
      className={cn("max-w-lg", className)}
    >
      <AgentSurfaceHeader
        icon={<Hourglass size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <span
            data-slot="agent-time-split-total"
            data-tone={readoutTone}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-muted/60 px-2.5 py-0.5 font-dotmatrix text-[0.65rem] tracking-wide text-foreground tabular-nums ring-1 ring-border/35"
          >
            <span
              aria-hidden
              data-slot="agent-time-split-total-dot"
              className={cn(
                "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                agentTimeSplitToneClass[readoutTone],
              )}
            />
            <span>{formatSeconds(total)}</span>
          </span>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Total", value: formatSeconds(total) },
            { label: "Buckets", value: buckets.length },
            {
              label: activeId ? "Focused" : "Largest",
              value: activeBucket ? `${activeBucket.label} (${Math.round((activeBucket.seconds / total) * 100)}%)` : "—",
            },
          ]}
        />
      ) : null}

      <div
        className="flex h-7 items-stretch gap-[2px]"
        role="img"
        aria-label={`Time split across ${buckets.length} buckets totaling ${formatSeconds(total)}`}
      >
        {ticks.map((tick, idx) => {
          const dimmed = activeId !== null && activeId !== tick.bucketId
          const active = activeId === tick.bucketId
          return (
            <span
              key={idx}
              aria-hidden
              className="flex flex-1 animate-[s02-fade-in_220ms_var(--ease-snappy)] motion-reduce:animate-none"
              style={{ animationDelay: `${Math.min(idx * 6, 280)}ms` }}
            >
              <span
                data-slot="agent-time-split-tick"
                data-tone={tick.tone}
                data-bucket-id={tick.bucketId}
                className={cn(
                  "h-full w-full rounded-[2px] transition-[opacity,transform,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  active ? "bg-brand" : agentTimeSplitToneClass[tick.tone],
                )}
                style={{
                  opacity: dimmed ? 0.14 : active ? 1 : tick.shade,
                  transform: active ? "scaleY(1.08)" : undefined,
                }}
              />
            </span>
          )
        })}
      </div>

      <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {buckets.map((bucket, index) => {
          const pct = Math.round((bucket.seconds / total) * 100)
          const tone = resolveBucketTone(bucket, index)
          const active = activeId === bucket.id
          return (
            <li key={bucket.id}>
              <button
                type="button"
                aria-pressed={active}
                data-active={active || undefined}
                data-tone={tone}
                data-bucket-id={bucket.id}
                onMouseEnter={() => setActiveId(bucket.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(bucket.id)}
                onBlur={() => setActiveId(null)}
                onClick={() => setActiveId(active ? null : bucket.id)}
                className={cn(
                  "flex min-h-11 w-full flex-col gap-1 rounded-lg px-2.5 py-2 text-left outline-none transition-[background-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] sm:min-h-0",
                  active
                    ? "bg-muted/80 shadow-[var(--shadow-surface)]"
                    : "bg-muted/35 hover:bg-muted/55",
                )}
              >
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span
                    aria-hidden
                    data-slot="agent-time-split-bucket-dot"
                    className={cn(
                      "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      agentTimeSplitToneClass[tone],
                    )}
                  />
                  <span className="truncate">{bucket.label}</span>
                </span>
                <span className="font-dotmatrix text-xs text-foreground tabular-nums">
                  {formatSeconds(bucket.seconds)}{" "}
                  <span className="text-muted-foreground">· {pct}%</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <ul
        data-slot="agent-time-split-legend"
        className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border/25 pt-3"
      >
        {buckets.map((bucket, index) => {
          const pct = Math.round((bucket.seconds / total) * 100)
          const tone = resolveBucketTone(bucket, index)
          return (
            <li
              key={bucket.id}
              data-slot="agent-time-split-legend-item"
              data-tone={tone}
              data-bucket-id={bucket.id}
              className="flex items-center gap-1.5 text-xs"
            >
              <span
                aria-hidden
                data-slot="agent-time-split-legend-dot"
                className={cn(
                  "size-1.5 shrink-0 rounded-full",
                  agentTimeSplitToneClass[tone],
                )}
              />
              <span className="text-muted-foreground">{bucket.label}</span>
              <span className="font-dotmatrix text-foreground tabular-nums">
                {formatSeconds(bucket.seconds)}
              </span>
              <span className="font-dotmatrix text-muted-foreground tabular-nums">
                · {pct}%
              </span>
            </li>
          )
        })}
      </ul>
    </AgentSurface>
  )
}

export { AgentTimeSplit }
export type { AgentTimeBucket }
