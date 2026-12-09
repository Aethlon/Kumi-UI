import * as React from "react"
import { Trophy } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface ExperimentVariant {
  id: string
  name: string
  rate: string
  points: number[]
}

function ExperimentCard({
  title = "Retry backoff prompt v2",
  metric = "Success rate",
  variants,
  onPickWinner,
  className,
}: {
  title?: string
  metric?: string
  variants: ExperimentVariant[]
  onPickWinner?: (variantId: string) => void
  className?: string
}) {
  const [winner, setWinner] = React.useState<string | null>(null)
  const [altMetric, setAltMetric] = React.useState(false)

  return (
    <section
      data-slot="experiment-card"
      aria-label={title}
      className={cn(
        "group/exp flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <p className="text-sm font-normal text-foreground">{title}</p>
          <p className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
            A/B · {altMetric ? "P95 LATENCY" : metric.toUpperCase()}
          </p>
        </div>
        <Button size="xs" variant="ghost" onClick={() => setAltMetric((m) => !m)}>
          Switch metric
        </Button>
      </div>

      <div className="grid gap-2">
        {variants.map((variant, vIdx) => {
          const isWinner = winner === variant.id
          const maxPt = Math.max(1, ...variant.points)
          return (
            <div
              key={variant.id}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors",
                isWinner
                  ? "bg-muted/80 shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_30%,transparent)]"
                  : "bg-muted/35",
              )}
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs text-foreground">{variant.name}</p>
                <p className="font-dotmatrix text-sm text-foreground tabular-nums">
                  {altMetric ? (vIdx === 0 ? "412ms" : "298ms") : variant.rate}
                </p>
              </div>
              <div className="flex h-6 w-20 items-end gap-0.5" aria-hidden>
                {variant.points.map((pt, idx) => (
                  <span
                    key={idx}
                    className="flex-1 rounded-t-[1px] bg-foreground"
                    style={{
                      height: `${(pt / maxPt) * 100}%`,
                      opacity: vIdx === 0 ? 0.45 : 0.9,
                    }}
                  />
                ))}
              </div>
              <Button
                size="xs"
                variant={isWinner ? "default" : "secondary"}
                onClick={() => {
                  setWinner(variant.id)
                  onPickWinner?.(variant.id)
                }}
                className="gap-1"
              >
                {isWinner ? <Trophy size={11} weight="light" aria-hidden /> : null}
                {isWinner ? "Winner" : "Pick"}
              </Button>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export { ExperimentCard }
export type { ExperimentVariant }
