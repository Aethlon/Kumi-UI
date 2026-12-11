import type { HTMLAttributes } from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import {
  CheckIcon as Check,
  MinusIcon as Minus,
  SparkleIcon as Sparkle,
  TrendDownIcon as TrendDown,
  TrendUpIcon as TrendUp,
} from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"

export const predictionCardVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "gap-2 text-xs", default: "", lg: "gap-4" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type PredictionCardVariantProps = VariantProps<typeof predictionCardVariants>

export type PredictionTrend = "up" | "down" | "flat"

export interface PredictionCardProps extends HTMLAttributes<HTMLDivElement> {
  label?: string
  value: string | number
  unit?: string
  confidence: number
  model?: string
  horizon?: string
  trend?: PredictionTrend
  summary?: string
  acknowledged?: boolean
  onAcknowledge?: () => void
  acknowledgeLabel?: string
}

const TREND_META: Record<PredictionTrend, { label: string; className: string }> = {
  up: { label: "Rising", className: "border-border/35 bg-muted/50 text-rx-emerald" },
  down: { label: "Falling", className: "border-border/35 bg-muted/50 text-rx-rose" },
  flat: { label: "Flat", className: "border-border/35 bg-muted/50 text-muted-foreground" },
}

function PredictionCard({
  label = "Prediction",
  value,
  unit,
  confidence,
  model,
  horizon,
  trend,
  summary,
  acknowledged = false,
  onAcknowledge,
  acknowledgeLabel = "Acknowledge prediction",
  variant,
  size,
  className,
  ...props
}: PredictionCardProps & PredictionCardVariantProps) {
  const clamped = Math.min(100, Math.max(0, confidence))
  const TrendIcon = trend === "down" ? TrendDown : trend === "flat" ? Minus : TrendUp

  return (
    <div
      data-slot="prediction-card"
      data-trend={trend}
      className={cn(predictionCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 font-semibold text-foreground">
          <Sparkle size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        {trend ? (
          <Badge variant="outline" className={cn(TREND_META[trend].className)}>
            <TrendIcon size={12} weight="light" aria-hidden />
            {TREND_META[trend].label}
          </Badge>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-wrap items-baseline gap-1.5">
        <p className="font-dotmatrix text-3xl tabular-nums text-foreground">{value}</p>
        {unit ? (
          <p className="font-dotmatrix text-xs tabular-nums text-muted-foreground">{unit}</p>
        ) : null}
      </div>

      {summary ? <p className="font-normal text-muted-foreground">{summary}</p> : null}

      <div className="grid gap-1.5">
        <div className="flex items-center justify-between gap-3">
          <span className="font-normal text-muted-foreground">Confidence</span>
          <span className="font-dotmatrix text-xs tabular-nums text-foreground">
            {Math.round(clamped)}%
          </span>
        </div>
        <ProgressPrimitive.Root
          role="meter"
          value={clamped}
          min={0}
          max={100}
          aria-label={`${label} confidence`}
          aria-valuetext={`Confidence ${Math.round(clamped)} percent`}
          className="w-full"
        >
          <ProgressTrack className="h-2">
            <ProgressIndicator className="bg-brand motion-reduce:transition-none [&>span]:hidden" />
          </ProgressTrack>
        </ProgressPrimitive.Root>
      </div>

      {model || horizon ? (
        <p className="flex flex-wrap gap-x-3 gap-y-1 font-dotmatrix text-xs tabular-nums text-muted-foreground">
          {model ? <span>{model}</span> : null}
          {horizon ? <span>{horizon}</span> : null}
        </p>
      ) : null}

      {onAcknowledge ? (
        acknowledged ? (
          <p className="s02-pop-in flex items-center gap-1.5 border-t border-border/35 pt-3 text-xs font-normal text-muted-foreground">
            <Check size={16} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
            Acknowledged
          </p>
        ) : (
          <div className="flex justify-end border-t border-border/35 pt-3">
            <Button type="button" size="sm" variant="outline" onClick={onAcknowledge} aria-label={acknowledgeLabel}>
              {acknowledgeLabel}
            </Button>
          </div>
        )
      ) : null}
    </div>
  )
}

export { PredictionCard }
