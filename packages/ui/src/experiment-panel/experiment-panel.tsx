import * as React from "react"
import { FlaskIcon as Flask, MinusIcon as Minus, PlusIcon as Plus } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { experimentPanelVariants, type ExperimentPanelVariantProps } from "./experiment-panel.variants"
import type { ExperimentPanelProps, ExperimentPanelTone, ExperimentPanelVariant } from "./experiment-panel.types"

const DEFAULT_VARIANTS: ExperimentPanelVariant[] = [
  { id: "a", name: "Control A", weight: 50, metric: "Conversion", metricValue: "4.1%", tone: "muted" },
  { id: "b", name: "Variant B", weight: 30, metric: "Conversion", metricValue: "4.8%", tone: "emerald" },
  { id: "c", name: "Variant C", weight: 20, metric: "Conversion", metricValue: "3.9%", tone: "sky" },
]

const TONE_FILL: Record<ExperimentPanelTone, string> = {
  brand: "bg-brand",
  sky: "bg-rx-sky",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  violet: "bg-rx-violet",
  muted: "bg-muted-foreground/60",
}

const DEFAULT_TONES: ExperimentPanelTone[] = ["brand", "emerald", "sky", "violet", "amber", "muted"]

function clampWeight(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)))
}

function ExperimentPanel({
  title = "Checkout headline test",
  description = "Traffic allocation across variants. Total must be 100%.",
  variants = DEFAULT_VARIANTS,
  step = 5,
  disabled,
  onWeightsChange,
  className,
  variant,
  size,
  ...props
}: ExperimentPanelProps & ExperimentPanelVariantProps) {
  const [state, setState] = React.useState<ExperimentPanelVariant[]>(variants)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  React.useEffect(() => {
    setState(variants)
  }, [variants])

  const total = state.reduce((sum, entry) => sum + clampWeight(entry.weight), 0)
  const balanced = total === 100
  const summary =
    state.length === 0
      ? `${title}. No variants.`
      : `${title}. Allocation ${state.map((entry) => `${entry.name} ${clampWeight(entry.weight)}%`).join(", ")}. Total ${total}%.`

  function adjust(id: string, delta: number) {
    const next = state.map((entry) =>
      entry.id === id ? { ...entry, weight: clampWeight(entry.weight + delta) } : entry,
    )
    setState(next)
    onWeightsChange?.(next)
  }

  return (
    <div
      data-slot="experiment-panel"
      role="figure"
      aria-label={summary}
      className={cn(experimentPanelVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <Flask size={18} weight="light" aria-hidden className="mt-0.5 shrink-0 text-muted-foreground" />
          <div className="min-w-0">
            <p className="truncate text-sm font-normal text-foreground">{title}</p>
            <p className="mt-0.5 truncate text-xs font-normal text-muted-foreground">{description}</p>
          </div>
        </div>
        <Badge variant="outline" className="h-5 shrink-0 rounded-md px-1.5 py-0">
          <span
            className={cn(
              "font-dotmatrix text-[0.65rem] leading-none tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              balanced ? "text-rx-emerald" : "text-rx-amber",
            )}
          >
            <span key={total} className="s02-pop-in inline-block motion-reduce:animate-none">
              TOTAL {total}%
            </span>
          </span>
        </Badge>
      </div>

      {state.length === 0 ? (
        <p className="py-1 text-sm font-normal text-muted-foreground">No variants yet.</p>
      ) : (
        <>
          <div aria-hidden className="flex h-2.5 w-full min-w-0 overflow-hidden rounded-full bg-muted">
            {state.map((entry, index) => (
              <span
                key={entry.id}
                className={cn(
                  "h-full shrink-0 transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  TONE_FILL[entry.tone ?? DEFAULT_TONES[index % DEFAULT_TONES.length] ?? "brand"],
                )}
                style={{
                  width: `${mounted ? clampWeight(entry.weight) : 0}%`,
                  transitionDelay: `${Math.min(index * 40, 240)}ms`,
                }}
              />
            ))}
          </div>

          <div className="flex flex-col gap-1.5">
            {state.map((entry, index) => {
              const weight = clampWeight(entry.weight)
              return (
                <div
                  key={entry.id}
                  className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-border/35 bg-muted/30 px-3 py-2 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/60 focus-within:bg-muted/60 motion-reduce:transition-none"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      aria-hidden
                      className={cn(
                        "size-2.5 shrink-0 rounded-[3px]",
                        TONE_FILL[entry.tone ?? DEFAULT_TONES[index % DEFAULT_TONES.length] ?? "brand"],
                      )}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-normal text-foreground">{entry.name}</p>
                      {entry.metric ? (
                        <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                          {entry.metric.toUpperCase()}
                          {entry.metricValue ? ` / ${entry.metricValue}` : ""}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <Button
                      type="button"
                      size="icon-xs"
                      variant="ghost"
                      className="min-h-11 min-w-11"
                      aria-label={`Decrease ${entry.name} allocation by ${step}`}
                      disabled={disabled || weight <= 0}
                      onClick={() => adjust(entry.id, -step)}
                    >
                      <Minus size={12} weight="light" aria-hidden />
                    </Button>
                    <span
                      aria-live="polite"
                      aria-label={`${entry.name} allocation`}
                      className="w-10 text-center font-dotmatrix text-sm text-foreground tabular-nums"
                    >
                      <span key={weight} className="s02-pop-in inline-block motion-reduce:animate-none">
                        {weight}%
                      </span>
                    </span>
                    <Button
                      type="button"
                      size="icon-xs"
                      variant="ghost"
                      className="min-h-11 min-w-11"
                      aria-label={`Increase ${entry.name} allocation by ${step}`}
                      disabled={disabled || weight >= 100}
                      onClick={() => adjust(entry.id, step)}
                    >
                      <Plus size={12} weight="light" aria-hidden />
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>

          <p
            aria-live="polite"
            className={cn(
              "font-dotmatrix text-xs tabular-nums",
              balanced ? "text-rx-emerald" : "text-rx-amber",
            )}
          >
            {balanced ? "ALLOCATION BALANCED / 100%" : `TOTAL MUST BE 100% / NOW ${total}%`}
          </p>
        </>
      )}
    </div>
  )
}

export { ExperimentPanel }
