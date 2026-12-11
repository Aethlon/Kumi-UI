import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import {
  CircleCheckIcon as CheckCircle,
  TrophyIcon as Trophy,
  TriangleAlertIcon as Warning,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import { abTestCardVariants, type AbTestCardVariantProps } from "./ab-test-card.variants"
import type { AbTestCardProps } from "./ab-test-card.types"

const DEFAULT_VARIANTS = [
  { id: "a", name: "Control A", visitors: 12480, conversions: 512 },
  { id: "b", name: "Variant B", visitors: 12310, conversions: 591 },
]

function rateOf(entry: { visitors: number; conversions: number; rate?: number }) {
  if (entry.rate !== undefined) return entry.rate
  return entry.visitors > 0 ? (entry.conversions / entry.visitors) * 100 : 0
}

function formatRate(value: number) {
  return `${value.toFixed(1)}%`
}

function AbTestCard({
  title = "Checkout headline test",
  metric = "Conversion",
  variants = DEFAULT_VARIANTS,
  confidence = 95,
  significanceNote,
  winnerId,
  onPickWinner,
  className,
  variant,
  size,
  ...props
}: AbTestCardProps & AbTestCardVariantProps) {
  const [internalWinner, setInternalWinner] = React.useState<string | null>(null)
  const winner = winnerId ?? internalWinner

  const scored = variants.map((entry) => ({ entry, rate: rateOf(entry) }))
  const maxRate = Math.max(0.0001, ...scored.map((item) => item.rate))
  const leader = scored.reduce<(typeof scored)[number] | null>(
    (best, item) => (best === null || item.rate > best.rate ? item : best),
    null,
  )
  const significant = confidence >= 95 && leader !== null && scored.length > 1
  const delta =
    leader && scored.length > 1
      ? Math.max(...scored.map((item) => item.rate)) - Math.min(...scored.map((item) => item.rate))
      : 0

  const note =
    significanceNote ??
    (scored.length < 2
      ? "Add a second variant to compare significance."
      : significant
        ? `Significant at ${confidence}% confidence — ${leader?.entry.name} leads by ${delta.toFixed(1)} pts.`
        : `Not yet significant at ${confidence}% — keep collecting data before picking a winner.`)

  function pick(id: string) {
    if (winnerId === undefined) setInternalWinner(id)
    onPickWinner?.(id)
  }

  return (
    <div data-slot="ab-test-card" className={cn(abTestCardVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          <p className="mt-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
            A/B · {metric.toUpperCase()}
          </p>
        </div>
        <span aria-live="polite" className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {variants.length} VARIANTS
        </span>
      </div>

      {variants.length === 0 ? (
        <p className="py-1 text-sm font-normal text-muted-foreground">No variants to compare yet.</p>
      ) : (
        <div className="s02-list-in flex flex-col gap-2">
          {scored.map(({ entry, rate }, index) => {
            const isLeader = leader?.entry.id === entry.id
            const isWinner = winner === entry.id
            const barPercent = Math.min(100, Math.max(0, (rate / maxRate) * 100))
            return (
              <div
                key={entry.id}
                data-leader={isLeader ? "true" : "false"}
                data-winner={isWinner ? "true" : "false"}
                className={cn(
                  "flex min-w-0 flex-col gap-2 rounded-lg border px-3 py-2.5 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  isWinner
                    ? "border-brand/60 bg-muted/50"
                    : "border-border/35 bg-muted/30",
                )}
              >
                <div className="flex min-w-0 items-center justify-between gap-2">
                  <p className="flex min-w-0 items-center gap-2">
                    <span className="truncate text-sm font-normal text-foreground">{entry.name}</span>
                    {isLeader ? (
                      <Badge variant="outline" className="s02-overlay-in h-5 shrink-0 rounded-md px-1.5 py-0 text-rx-emerald">
                        <span className="font-dotmatrix text-[0.65rem] leading-none">LEADER</span>
                      </Badge>
                    ) : null}
                  </p>
                  <p className="shrink-0 font-dotmatrix text-sm text-foreground tabular-nums">{formatRate(rate)}</p>
                </div>
                <ProgressPrimitive.Root
                  value={barPercent}
                  min={0}
                  max={100}
                  aria-label={`${entry.name} ${metric.toLowerCase()} rate`}
                  aria-valuetext={`${formatRate(rate)} from ${entry.conversions.toLocaleString("en-US")} of ${entry.visitors.toLocaleString("en-US")} visitors`}
                  className="w-full"
                >
                  <ProgressTrack className="h-1.5">
                    <ProgressIndicator
                      style={{ transitionDelay: `${Math.min(index * 60, 240)}ms` }}
                      className={cn(
                        isLeader ? "bg-rx-emerald" : "bg-muted-foreground/60",
                        "transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none [&>span]:hidden",
                      )}
                    />
                  </ProgressTrack>
                </ProgressPrimitive.Root>
                <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                  <p className="font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
                    {entry.conversions.toLocaleString("en-US")} / {entry.visitors.toLocaleString("en-US")}
                  </p>
                  {onPickWinner ? (
                    <Button
                      type="button"
                      size="xs"
                      variant={isWinner ? "default" : "secondary"}
                      aria-pressed={isWinner}
                      onClick={() => pick(entry.id)}
                      className="gap-1"
                    >
                      {isWinner ? <Trophy size={12} weight="light" aria-hidden /> : null}
                      {isWinner ? "Winner" : "Pick winner"}
                    </Button>
                  ) : null}
                </div>
              </div>
            )
          })}
        </div>
      )}

      <p
        aria-live="polite"
        className={cn(
          "flex items-start gap-1.5 text-xs font-normal",
          significanceNote || significant ? "text-muted-foreground" : "text-rx-amber",
        )}
      >
        {significanceNote || significant ? (
          <CheckCircle size={14} weight="light" aria-hidden className="mt-px shrink-0 text-rx-emerald" />
        ) : (
          <Warning size={14} weight="light" aria-hidden className="mt-px shrink-0 text-rx-amber" />
        )}
        <span>{note}</span>
      </p>
    </div>
  )
}

export { AbTestCard }
