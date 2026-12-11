import * as React from "react"
import { TrophyIcon as Trophy } from "@kumi/icons"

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
  const [mounted, setMounted] = React.useState(
    () =>
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )

  React.useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section
      data-slot="experiment-card"
      aria-label={title}
      className={cn(
        "group/exp flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-normal text-foreground">{title}</p>
          <p className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
            A/B · {altMetric ? "P95 LATENCY" : metric.toUpperCase()}
          </p>
        </div>
        <Button
          size="xs"
          variant="ghost"
          aria-pressed={altMetric}
          onClick={() => setAltMetric((m) => !m)}
        >
          Switch metric
        </Button>
      </div>

      <div className="grid gap-2">
        {variants.map((variant, vIdx) => {
          const isWinner = winner === variant.id
          const maxPt = Math.max(1, ...variant.points)
          const rateText = altMetric
            ? vIdx === 0
              ? "412ms"
              : "298ms"
            : variant.rate
          return (
            <div
              key={variant.id}
              data-winner={isWinner || undefined}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                isWinner
                  ? "bg-muted/80 ring-1 ring-rx-emerald/60 ring-inset"
                  : "bg-muted/35",
              )}
            >
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 truncate text-xs text-foreground">
                  {isWinner ? (
                    <span
                      aria-hidden
                      className="size-1.5 shrink-0 rounded-full bg-rx-emerald transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                    />
                  ) : null}
                  <span className="truncate">{variant.name}</span>
                </p>
                <p className="font-dotmatrix text-sm text-foreground tabular-nums">
                  <span
                    key={`${altMetric ? "alt" : "main"}:${rateText}`}
                    className="s02-pop-in inline-block motion-reduce:animate-none"
                  >
                    {rateText}
                  </span>
                </p>
              </div>
              <div className="flex h-6 w-20 shrink-0 items-end gap-0.5" aria-hidden>
                {variant.points.map((pt, idx) => (
                  <span
                    key={idx}
                    className={cn(
                      "flex-1 rounded-t-[1px] transition-[height,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      isWinner ? "bg-rx-emerald" : "bg-foreground",
                    )}
                    style={{
                      height: `${mounted ? (pt / maxPt) * 100 : 0}%`,
                      opacity: vIdx === 0 ? 0.45 : 0.9,
                      transitionDelay: `${Math.min((vIdx * 3 + idx) * 30, 240)}ms`,
                    }}
                  />
                ))}
              </div>
              <Button
                size="xs"
                variant={isWinner ? "default" : "secondary"}
                aria-pressed={isWinner}
                aria-label={`${isWinner ? "Winner" : "Pick"} ${variant.name}`}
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
