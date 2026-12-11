import type { HTMLAttributes } from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import {
  TrophyIcon as Trophy,
  TrendDownIcon as TrendDown,
  TrendUpIcon as TrendUp,
} from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"

export const scoreCardVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "gap-2 text-xs", default: "", lg: "gap-4" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ScoreCardVariantProps = VariantProps<typeof scoreCardVariants>

export interface ScoreCardProps extends HTMLAttributes<HTMLDivElement> {
  label?: string
  score: number
  maxScore?: number
  grade?: string
  delta?: number
  deltaLabel?: string
  caption?: string
}

function gradeFor(percent: number) {
  if (percent >= 90) return "A"
  if (percent >= 75) return "B"
  if (percent >= 60) return "C"
  if (percent >= 40) return "D"
  return "F"
}

function ScoreCard({
  label = "Score",
  score,
  maxScore = 100,
  grade,
  delta,
  deltaLabel,
  caption,
  variant,
  size,
  className,
  ...props
}: ScoreCardProps & ScoreCardVariantProps) {
  const safeMax = maxScore > 0 ? maxScore : 100
  const clamped = Math.min(safeMax, Math.max(0, score))
  const percent = (clamped / safeMax) * 100
  const derivedGrade = grade ?? gradeFor(percent)
  const fill =
    percent >= 75 ? "bg-brand" : percent >= 40 ? "bg-rx-amber" : "bg-rx-rose"
  const DeltaIcon = delta !== undefined && delta < 0 ? TrendDown : TrendUp

  return (
    <div
      data-slot="score-card"
      data-grade={derivedGrade}
      className={cn(scoreCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 font-semibold text-foreground">
          <Trophy size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <Badge
          key={derivedGrade}
          variant="outline"
          className={cn(
            "motion-safe:animate-[s02-fade-in_180ms_var(--ease-snappy)_both]",
            "border-border/35 bg-muted/50 font-dotmatrix tabular-nums",
            derivedGrade === "D" || derivedGrade === "F"
              ? "text-rx-rose"
              : derivedGrade === "C"
                ? "text-rx-amber"
                : "text-foreground",
          )}
        >
          GRADE {derivedGrade}
        </Badge>
      </div>

      <div className="flex min-w-0 flex-wrap items-baseline gap-1.5">
        <p
          key={Math.round(clamped)}
          className="font-dotmatrix text-4xl tabular-nums text-foreground motion-safe:animate-[s02-fade-in_180ms_var(--ease-snappy)_both]"
        >
          {Math.round(clamped)}
        </p>
        <p className="font-dotmatrix text-xs tabular-nums text-muted-foreground">/ {safeMax}</p>
        {delta !== undefined ? (
          <p
            className={cn(
              "flex items-center gap-1 font-dotmatrix text-xs tabular-nums",
              delta < 0 ? "text-rx-rose" : "text-rx-emerald",
            )}
          >
            <DeltaIcon size={12} weight="light" aria-hidden />
            {delta > 0 ? `+${Math.round(delta)}` : Math.round(delta)}
            {deltaLabel ? (
              <span className="font-normal text-muted-foreground">{deltaLabel}</span>
            ) : null}
          </p>
        ) : null}
      </div>

      <ProgressPrimitive.Root
        role="meter"
        value={percent}
        min={0}
        max={100}
        aria-label={label}
        aria-valuetext={`${label} ${Math.round(clamped)} out of ${safeMax}, grade ${derivedGrade}`}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator className={cn("motion-reduce:transition-none [&>span]:hidden", fill)} />
        </ProgressTrack>
      </ProgressPrimitive.Root>

      {caption ? <p className="font-normal text-muted-foreground">{caption}</p> : null}
    </div>
  )
}

export { ScoreCard }
